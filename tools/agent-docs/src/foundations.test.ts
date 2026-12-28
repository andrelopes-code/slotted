import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { loadFoundations, parseFoundation } from './foundations.ts';

const root = resolve(import.meta.dirname, '../../..');

function page(...body: string[]): string {
  return ['---', 'title: Styling', "description: 'Layers, and tokens.'", '---', '', ...body].join(
    '\n',
  );
}

describe('parseFoundation', () => {
  it('opens with the title and the description, and keeps the text and the code', () => {
    const source = page('A rule.', '', '```tsx', "import { a } from 'a';", '<A />', '```');

    expect(parseFoundation('styling', source, 'react')).toEqual({
      name: 'styling',
      title: 'Styling',
      description: 'Layers, and tokens.',
      content: [
        '<!-- index: ../index.md -->',
        '# Styling',
        '',
        'Layers, and tokens.',
        '',
        'A rule.',
        '',
        '```tsx',
        "import { a } from 'a';",
        '<A />',
        '```',
        '',
      ].join('\n'),
    });
  });

  it('points a link of the site at the file the package ships', () => {
    const { content } = parseFoundation(
      'styling',
      page(
        '[Setup](/foundations/setup/#fonts) [Shell](/react/components/app-shell/)',
        '[Tokens](/angular/tokens.md) [npm](https://example.com/)',
      ),
      'react',
    );

    expect(content).toContain('[Setup](./setup.md#fonts) [Shell](../app-shell.md)');
    expect(content).toContain('[Tokens](../tokens.md) [npm](https://example.com/)');
  });

  it('writes where the defaults are in place of the table the site draws', () => {
    const { content } = parseFoundation(
      'configuration',
      page(
        "import DefaultsReference from '../DefaultsReference.astro';",
        '',
        '<DefaultsReference />',
      ),
      'react',
    );

    expect(content).not.toContain('import');
    expect(content).toContain('`Axes and defaults`');
  });

  it('leaves out the section of the other framework, up to the next heading of its level', () => {
    const source = page(
      '## Locale',
      '### React',
      'Wrap.',
      '### Angular',
      'Provide.',
      '#### Where',
      'In the bootstrap.',
      '## Angular',
      'The docs are in `node_modules/@slotted/angular/docs/index.md`.',
      '## Next',
      'Both.',
    );
    const [react, angular] = (['react', 'angular'] as const).map(
      (binding) => parseFoundation('language', source, binding).content,
    );

    expect(react).toContain('## Locale\n### React\nWrap.\n## Next\nBoth.\n');
    expect(angular).not.toContain('Wrap.');
    expect(angular).toContain(
      '#### Where\nIn the bootstrap.\n## Angular\nThe docs are in `../index.md`.',
    );
  });

  it.each([
    ['a component with no text form', '<Chart />'],
    ['a link to a page the package does not hold', '[Lab](/lab/)'],
  ])('refuses %s', (_, line) => {
    expect(() => parseFoundation('styling', page(line), 'react')).toThrow(
      /foundations\/styling\.mdx/,
    );
  });
});

describe('loadFoundations', () => {
  it('reads every foundation page of the site', () => {
    const names = loadFoundations(root, 'react').map(({ name }) => name);

    expect(names).toEqual(expect.arrayContaining(['setup', 'configuration', 'language']));
    for (const { content } of loadFoundations(root, 'react')) expect(content).not.toContain('](/');
  });
});
