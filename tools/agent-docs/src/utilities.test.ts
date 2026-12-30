import { resolve } from 'node:path';

import { beforeAll, describe, expect, it } from 'vitest';

import { loadFamilies } from './load.ts';
import { PACKAGE_DIR, readSurface, type Surface } from './surface.ts';
import type { Binding } from './types.ts';
import { loadUtilities, renderUtilities, utilitySurface } from './utilities.ts';

const root = resolve(import.meta.dirname, '../../..');

describe('renderUtilities', () => {
  const surface: Surface = new Map([
    [
      '@slotted/core/count',
      [
        {
          name: 'formatCount',
          signature: 'formatCount(count: number): string',
          summary: 'Writes a count.',
          isType: false,
          props: [],
        },
        { name: 'LIMIT', signature: 'LIMIT = 99', summary: '', isType: false, props: [] },
        {
          name: 'CountOptions',
          signature: 'CountOptions { max?: number; }',
          summary: '',
          isType: true,
          props: [],
        },
      ],
    ],
    [
      '@slotted/core/state',
      [{ name: 'hold', signature: 'hold(): void', summary: '', isType: false, props: [] }],
    ],
  ]);
  const catalog = {
    groups: [
      {
        title: 'Format a value',
        modules: { '@slotted/core/count': 'Writes a count.', '@slotted/angular/i18n': 'Words.' },
      },
      { title: 'Theme', modules: { '@slotted/angular/theme': 'Themes a region.' } },
      {
        title: 'Machinery',
        note: 'Written for the components.',
        modules: { '@slotted/core/state': 'Holds a value.' },
      },
    ],
  };
  const files = renderUtilities(catalog, surface);

  it('writes one page per module, with each export and how it is called', () => {
    expect(files.get('core-count.md')).toBe(
      [
        '<!-- index: ./index.md -->',
        '# @slotted/core/count',
        '',
        'Writes a count.',
        '',
        '```ts',
        "import { formatCount } from '@slotted/core/count';",
        '```',
        '',
        '- `formatCount(count: number): string` — Writes a count.',
        '- `LIMIT = 99`',
        '',
        '## Types',
        '',
        '- `CountOptions { max?: number; }`',
        '',
      ].join('\n'),
    );
  });

  it('says on the index and on the page which modules are written for the components', () => {
    const note = 'Written for the components.';

    expect(files.get('index.md')).toContain(
      `## Machinery\n\n${note}\n\n- [@slotted/core/state](./core-state.md): Holds a value.\n`,
    );
    expect(files.get('core-state.md')).toContain(`Holds a value.\n\n${note}\n`);
    expect(files.get('core-count.md')).not.toContain(note);
  });

  it('moves the types of a module that exceeds the budget to a page of their own', () => {
    const types = Array.from({ length: 400 }, (_, i) => ({
      name: `Count${i}`,
      signature: `Count${i} { value: number; max?: number; label?: string; locale?: string; }`,
      summary: '',
      isType: true,
      props: [],
    }));
    const split = renderUtilities(catalog, new Map([['@slotted/core/count', types]]));

    expect(split.get('core-count.md')).toContain(
      'Types: [core-count.types.md](./core-count.types.md).',
    );
    expect(split.get('core-count.md')).not.toContain('Count7 {');
    expect(split.get('core-count.types.md')).toContain('- `Count7 { value: number;');
  });

  it('indexes the modules the binding has, by task, and no group without one', () => {
    const index = files.get('index.md')!;

    expect(index).toContain(
      '## Format a value\n\n- [@slotted/core/count](./core-count.md): Writes a count.\n',
    );
    expect(index).not.toContain('angular');
    expect(index).not.toContain('Theme');
  });
});

describe.each(['react', 'angular'] as const)('the utilities of %s', (binding) => {
  let surface: Surface;

  beforeAll(async () => {
    surface = await surfaceOf(binding);
  }, 60_000);

  it('are the modules the packages export, each with its purpose', () => {
    const listed = loadUtilities(root)
      .groups.flatMap(({ modules }) => Object.keys(modules))
      .filter((specifier) => /^@slotted\/core\//.test(specifier) || specifier.includes(binding));

    expect(listed.sort()).toEqual([...surface.keys()].sort());
  });

  it('name every export of their module', () => {
    const files = renderUtilities(loadUtilities(root), surface);
    const pages = [...surface].map(([specifier, exports]) => {
      const name = specifier.slice('@slotted/'.length).replaceAll('/', '-');
      const page = `${files.get(`${name}.md`)}${files.get(`${name}.types.md`)}`;

      return exports.filter((each) => !page.includes(each.name)).map((each) => each.name);
    });

    expect(pages.flat()).toEqual([]);
  });
});

async function surfaceOf(binding: Binding): Promise<Surface> {
  const families = (await loadFamilies(binding, root)).map(({ contract }) => contract.family);

  return utilitySurface(
    new Map([
      ...readSurface(PACKAGE_DIR(root, 'core')),
      ...readSurface(PACKAGE_DIR(root, binding)),
    ]),
    binding,
    families,
  );
}
