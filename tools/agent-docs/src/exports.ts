import { code, table } from './markdown.ts';
import type { ExportProp, PackageExport } from './surface.ts';
import type { FamilyInput } from './types.ts';

interface PropRow extends ExportProp {
  owners: string[];
}

export const EXPORTS_TEXT = {
  props: 'Other props',
  exports: 'Other exports',
  header: ['Name', 'Type', 'Applies to', 'Description'],
  undescribed: 'Exported without a description',
  types: 'Types',
} as const;

const IDENTIFIER = /[A-Za-z_$][\w$-]*/g;

/**
 * The props and the exports the reference tables of a family leave out. The
 * tables are written by hand; an agent that reads only them would take a prop
 * they forgot for one that does not exist.
 */
export function unlistedProps(input: FamilyInput): string[] {
  const { props } = namesOf(input);
  const rows = new Map<string, PropRow>();
  for (const { name: owner, props: declared } of values(input))
    for (const prop of declared.filter(({ name }) => !props.has(name))) {
      const key = JSON.stringify(prop);
      const row = rows.get(key) ?? { ...prop, owners: [] };
      rows.set(key, { ...row, owners: [...row.owners, owner] });
    }

  const own = [...rows.values()].filter(({ from }) => from === undefined);
  const shared = sharedProps([...rows.values()]);
  if (own.length === 0 && shared.length === 0) return [];

  return [
    `## ${EXPORTS_TEXT.props}`,
    '',
    ...(own.length === 0
      ? []
      : [
          ...table(
            EXPORTS_TEXT.header,
            own.map((row) => [
              code(row.name),
              code(row.type),
              row.owners.join(', '),
              row.summary || '—',
            ]),
          ),
          '',
        ]),
    ...shared.flatMap((line) => [line, '']),
  ];
}

export function unlistedExports(input: FamilyInput): string[] {
  const { exports } = namesOf(input);
  const missing = values(input).filter(({ name }) => !exports.has(name));
  const described = missing.filter(({ summary }) => summary !== '');
  const undescribed = missing.filter(({ summary }) => summary === '');
  const types = (input.exports ?? []).filter(({ isType, name }) => isType && !exports.has(name));
  if (missing.length === 0 && types.length === 0) return [];

  return [
    `## ${EXPORTS_TEXT.exports}`,
    '',
    ...(described.length === 0 ? [] : [...described.map(exportLine), '']),
    ...nameLine(EXPORTS_TEXT.undescribed, undescribed),
    ...typesLine(types),
  ];
}

/** One export on one line: how it is written, and what it is for. */
export function exportLine({ signature, selector, summary }: PackageExport): string {
  const directive = selector === undefined ? '' : `, selector ${code(selector)}`;

  return `- ${code(signature)}${directive}${summary === '' ? '' : ` — ${summary}`}`;
}

export function typesLine(types: readonly PackageExport[]): string[] {
  return nameLine(EXPORTS_TEXT.types, types);
}

function values(input: FamilyInput): readonly PackageExport[] {
  return (input.exports ?? []).filter(({ isType }) => !isType);
}

/**
 * The names the hand-written part of a page states: a row of a table, or a
 * code span of its prose. A bare word does not count, because `open` in a
 * sentence says nothing of a prop of that name.
 */
function namesOf(input: FamilyInput): { props: Set<string>; exports: Set<string> } {
  const props = new Set<string>();
  const exports = new Set<string>();
  const add = (names: Set<string>, text: string) => {
    for (const name of text.match(IDENTIFIER) ?? []) names.add(name);
  };
  const prose = [
    input.page?.description ?? '',
    ...(input.page?.sections ?? []).map((section) => section.text),
  ];

  for (const docs of Object.values(input.docs)) {
    add(exports, docs.imports?.source ?? '');
    add(exports, docs.imports?.selector ?? '');

    for (const row of [...(docs.api ?? []), ...(docs.composition ?? [])]) {
      add(props, row.name);
      add(exports, row.appliesTo);
      prose.push(row.description);
    }

    for (const row of docs.events ?? []) {
      add(props, row.name);
      prose.push(row.when);
    }

    prose.push(...(docs.accessibility ?? []));
    prose.push(...(docs.guidance ?? []).flatMap((section) => section.items));
  }

  for (const [, span] of prose.join('\n').matchAll(/`([^`]+)`/g)) add(props, span!);

  return { props, exports: new Set([...exports, ...props]) };
}

/** One line per component and family it takes props from: the other page describes them. */
function sharedProps(rows: readonly PropRow[]): string[] {
  const names = new Map<string, { from: string; owner: string; props: string[] }>();
  for (const { name, from, owners } of rows)
    for (const owner of from === undefined ? [] : owners) {
      const key = `${owner} ${from!}`;
      const line = names.get(key) ?? { from: from!, owner, props: [] };
      names.set(key, { ...line, props: [...line.props, name] });
    }

  return [...names.values()].map(
    ({ from, owner, props }) =>
      `Props of [${from}](./${from}.md) on ${code(owner)}: ${props.map(code).join(', ')}.`,
  );
}

function nameLine(label: string, exports: readonly PackageExport[]): string[] {
  return exports.length === 0
    ? []
    : [`${label}: ${exports.map(({ name }) => code(name)).join(', ')}.`, ''];
}
