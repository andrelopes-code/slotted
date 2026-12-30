import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { contentDir } from './content.ts';
import { exportLine, EXPORTS_TEXT } from './exports.ts';
import { fence } from './markdown.ts';
import type { PackageExport, Surface } from './surface.ts';
import { BUDGETS, type Binding } from './types.ts';

/**
 * `content/utilities.json`: what each module that is no family is for, grouped
 * by task. `note` says what an application may expect of a group written for the
 * components first.
 */
export interface Utilities {
  groups: readonly {
    title: string;
    note?: string;
    modules: Readonly<Record<string, string>>;
  }[];
}

export function loadUtilities(root: string): Utilities {
  return JSON.parse(readFileSync(join(contentDir(root), 'utilities.json'), 'utf8')) as Utilities;
}

/** The modules an application can import that have no family page: all of core, and the rest of the binding. */
export function utilitySurface(
  surface: Surface,
  binding: Binding,
  families: readonly string[],
): Surface {
  const pages = new Set(families.map((family) => `@slotted/${binding}/${family}`));

  return new Map([...surface].filter(([specifier]) => !pages.has(specifier)));
}

/** The files of `utilities/`: an index by task, and one page per module. */
export function renderUtilities(catalog: Utilities, surface: Surface): Map<string, string> {
  const files = new Map<string, string>();
  const index = [
    '# Utilities',
    '',
    'Functions and types an application imports beside the components: formatting, dates, queries,',
    'masks, focus. Look here before writing a helper. Each page lists every export of its module.',
    '',
  ];

  for (const { title, note, modules } of catalog.groups) {
    const present = Object.entries(modules).filter(([specifier]) => surface.has(specifier));
    if (present.length === 0) continue;

    index.push(`## ${title}`, '', ...(note === undefined ? [] : [note, '']));
    for (const [specifier, purpose] of present) {
      const page = specifier.slice('@slotted/'.length).replaceAll('/', '-');
      index.push(`- [${specifier}](./${page}.md): ${purpose}`);
      for (const [file, text] of modulePages(
        page,
        specifier,
        note === undefined ? purpose : `${purpose}\n\n${note}`,
        surface.get(specifier)!,
      ))
        files.set(file, text);
    }
    index.push('');
  }

  return files.set('index.md', index.join('\n'));
}

/** The page of a module, and one more for its types when both exceed the budget of a page. */
function modulePages(
  page: string,
  specifier: string,
  purpose: string,
  exports: readonly PackageExport[],
): [string, string][] {
  const values = exports.filter(({ isType }) => !isType);
  const types = exports.filter(({ isType }) => isType).map(exportLine);
  const [first] = values;

  const head = [
    '<!-- index: ./index.md -->',
    `# ${specifier}`,
    '',
    purpose,
    '',
    ...(first === undefined
      ? []
      : [...fence('ts', `import { ${first.name} } from '${specifier}';`), '']),
    ...(values.length === 0 ? [] : [...values.map(exportLine), '']),
  ];
  if (types.length === 0) return [[`${page}.md`, head.join('\n')]];

  const whole = [...head, `## ${EXPORTS_TEXT.types}`, '', ...types, ''].join('\n');
  if (Buffer.byteLength(whole) <= BUDGETS.family) return [[`${page}.md`, whole]];

  const file = `${page}.types.md`;

  return [
    [`${page}.md`, [...head, `${EXPORTS_TEXT.types}: [${file}](./${file}).`, ''].join('\n')],
    [file, [`<!-- index: ./index.md -->`, `# Types of ${specifier}`, '', ...types, ''].join('\n')],
  ];
}
