import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { contentDir } from './content.ts';
import { exportLine, typesLine } from './exports.ts';
import { fence } from './markdown.ts';
import type { Surface } from './surface.ts';
import type { Binding } from './types.ts';

/** `content/utilities.json`: what each module that is no family is for, grouped by task. */
export interface Utilities {
  groups: readonly { title: string; modules: Readonly<Record<string, string>> }[];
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

  for (const { title, modules } of catalog.groups) {
    const present = Object.entries(modules).filter(([specifier]) => surface.has(specifier));
    if (present.length === 0) continue;

    index.push(`## ${title}`, '');
    for (const [specifier, purpose] of present) {
      const file = `${specifier.slice('@slotted/'.length).replaceAll('/', '-')}.md`;
      index.push(`- [${specifier}](./${file}): ${purpose}`);
      files.set(file, modulePage(specifier, purpose, surface));
    }
    index.push('');
  }

  return files.set('index.md', index.join('\n'));
}

function modulePage(specifier: string, purpose: string, surface: Surface): string {
  const exports = surface.get(specifier)!;
  const values = exports.filter(({ isType }) => !isType);
  const [first] = values;

  return [
    '<!-- index: ./index.md -->',
    `# ${specifier}`,
    '',
    purpose,
    '',
    ...(first === undefined
      ? []
      : [...fence('ts', `import { ${first.name} } from '${specifier}';`), '']),
    ...(values.length === 0 ? [] : [...values.map(exportLine), '']),
    ...typesLine(exports.filter(({ isType }) => isType)),
  ].join('\n');
}
