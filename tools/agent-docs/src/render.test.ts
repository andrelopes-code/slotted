import type { ReferenceDocs } from '@slotted/storybook-workbench';
import { describe, expect, it } from 'vitest';

// @ts-expect-error -- a JavaScript module without declarations; only GROUPS is read.
import { GROUPS as SCHEMA_GROUPS } from '../../../specs/contract.schema.mjs';
import { fieldInput, legacyInput, longExamplesInput, markdownFamilyInput } from './fixtures.ts';
import {
  BudgetError,
  siteExampleErrors,
  renderAgentsSnippet,
  renderFamily,
  renderFamilyJson,
  renderIndex,
  renderSkillsIndex,
} from './render.ts';
import { collectStrings, untraceableLines } from './trace.ts';
import { parseSkill } from './skills.ts';
import { BUDGETS, GROUPS } from './types.ts';

const main = (input = fieldInput) => renderFamily(input).files[0]!.content;
const NO_CONTENT = {
  readme: '',
  choosing: '',
  topics: [],
  topicSources: new Map(),
  skills: new Map(),
};

describe('renderFamily', () => {
  it('writes the fixed sections in order and omits those without data', () => {
    expect(main(legacyInput).match(/^## .+$/gm)).toEqual(['## Props', '## Rules']);
    expect(main().match(/^## .+$/gm)).toEqual([
      '## Import',
      '## Minimal example',
      '## Anatomy',
      '## Props',
      '## Events',
      '## Axes and defaults',
      '## Rules',
      '## Tokens',
      '## Examples',
    ]);
  });

  it('writes a section of the family’s own after its rules, every line traced to the docs', () => {
    const guided = {
      ...fieldInput,
      docs: Object.fromEntries(
        Object.entries(fieldInput.docs).map(([key, docs]) => [
          key,
          {
            ...docs,
            guidance: [
              {
                title: 'Narrow containers',
                items: ['Below 600 pixels the label stands over the control.'],
              },
            ],
          },
        ]),
      ),
    };
    const content = main(guided);

    expect(content.match(/^## .+$/gm)).toEqual([
      '## Import',
      '## Minimal example',
      '## Anatomy',
      '## Props',
      '## Events',
      '## Axes and defaults',
      '## Rules',
      '## Narrow containers',
      '## Tokens',
      '## Examples',
    ]);
    expect(content).toContain(
      '## Narrow containers\n\n- Below 600 pixels the label stands over the control.\n',
    );
    expect(untraceableLines(content, collectStrings(guided))).toEqual([]);
  });

  it('labels a block by its compile verdict, never by its text', () => {
    const content = main();
    // The playground compiled although its text holds an ellipsis.
    expect(content).toMatch(/Example\n\n```tsx\n<Button>Loading…<\/Button>/);
    expect(content).toMatch(/Excerpt — not a complete module\n\n```tsx\n<Field labelPlacement/);
  });

  it('a site example replaces the scene with the same id', () => {
    const content = main();
    expect(content).toContain(fieldInput.examples[0]!.source);
    expect(content).not.toContain('<Field required>…</Field>;');
    expect(content).toContain('### Saying which answers are required');
  });

  it('titles a site example with the section of its page, not with its scene or its file name', () => {
    const [necessity] = fieldInput.examples;
    const text = { title: 'Required fields', note: 'An asterisk marks the label.' };
    const shown = {
      ...fieldInput,
      examples: [
        { ...necessity!, text },
        {
          ...necessity!,
          id: 'help',
          fileName: 'help.tsx',
          text: { title: 'Help', note: 'A hint.' },
        },
      ],
    };
    const content = main(shown);

    expect(content).toContain(
      '### Required fields\n\nAn asterisk marks the label.\n\nThe asterisk is the convention.\n',
    );
    expect(content).not.toContain('### Saying which answers are required');
    expect(content).toContain('### Help\n\nA hint.\n');
    expect(content).not.toContain('help.tsx');
    expect(untraceableLines(content, collectStrings(shown))).toEqual([]);
  });

  it('opens with what the family is for, and keeps the sections of its page that show no example', () => {
    const described = {
      ...fieldInput,
      page: {
        description: 'One labelled control of a form, with its help and its error.',
        sections: [{ title: 'Field or field group', text: 'A field holds one control.' }],
      },
    };
    const content = main(described);

    expect(content.split('## Import')[0]).toContain(described.page.description);
    expect(content).toContain(
      '## Usage\n\n### Field or field group\n\nA field holds one control.\n\n## Anatomy',
    );
    expect(untraceableLines(content, collectStrings(described))).toEqual([]);
  });

  it('lists every export and prop its tables leave out, and none that they name', () => {
    const hook = { isType: false, props: [] };
    const exported = {
      ...fieldInput,
      exports: [
        {
          ...hook,
          name: 'Field',
          signature: 'Field',
          summary: 'The field.',
          props: [
            { name: 'size', type: 'FieldSize', summary: 'Documented above.' },
            { name: 'span', type: "'one' | 'two'", summary: 'How many columns it takes.' },
          ],
        },
        {
          ...hook,
          name: 'FieldNote',
          signature: 'FieldNote',
          selector: '[slFieldNote]',
          summary: 'A line under the control.',
          props: [
            { name: 'span', type: "'one' | 'two'", summary: 'How many columns it takes.' },
            { name: 'live', type: 'boolean', summary: '', from: 'inline-message' },
            { name: 'tone', type: 'Tone', summary: '', from: 'inline-message' },
          ],
        },
        { ...hook, name: 'useField', signature: 'useField(): FieldState', summary: 'Its state.' },
        { ...hook, name: 'FieldSize', signature: 'FieldSize', summary: '', isType: true },
      ],
    };
    const content = main(exported);

    expect(content).toContain(
      [
        '## Other props',
        '',
        '| Name | Type | Applies to | Description |',
        '| --- | --- | --- | --- |',
        "| `span` | `'one' \\| 'two'` | Field, FieldNote | How many columns it takes. |",
        '',
        'Props of [inline-message](./inline-message.md) on `FieldNote`: `live`, `tone`.',
        '',
      ].join('\n'),
    );
    expect(content).toContain(
      [
        '## Other exports',
        '',
        '- `FieldNote`, selector `[slFieldNote]` — A line under the control.',
        '- `useField(): FieldState` — Its state.',
        '',
        'Types: `FieldSize`.',
      ].join('\n'),
    );
    expect(untraceableLines(content, collectStrings(exported))).toEqual([]);
  });

  it('moves the exports out of a page that exceeds its budget, before its props', () => {
    const exports = Array.from({ length: 400 }, (_, i) => ({
      name: `useField${i}`,
      signature: `useField${i}(): FieldState`,
      summary: 'A hook of the field, with a sentence that takes room on the page.',
      isType: false,
      props: [],
    }));
    const { files } = renderFamily({ ...fieldInput, exports });

    expect(files.map(({ path }) => path)).toContain('field.exports.md');
    expect(files.map(({ path }) => path)).not.toContain('field.props.md');
    expect(files[0]!.content).toContain('See [field.exports.md](./field.exports.md).');
  });

  it('writes the exports and the description to the JSON', () => {
    const exports = [
      { name: 'Field', signature: 'Field', summary: 'It.', isType: false, props: [] },
    ];
    const page = { description: 'One control and its label.', sections: [] };

    expect(renderFamilyJson({ ...fieldInput, exports, page })).toMatchObject({
      description: 'One control and its label.',
      exports,
    });
  });

  it('lists the titles of the examples it moves to a linked file', () => {
    const content = main(longExamplesInput);

    expect(content).toContain(
      'See [field.examples.md](./field.examples.md).\n\n- Scene 1\n- Scene 2\n',
    );
    expect(untraceableLines(content, collectStrings(longExamplesInput))).toEqual([]);
  });

  it('does not repeat the minimal example among the examples', () => {
    expect(main().split('<Button>Loading…</Button>').length).toBe(2);
  });

  it('keeps the column count when a cell holds a pipe or a line break', () => {
    const props = main().split('## Props')[1]!.split('\n## ')[0]!;
    const rows = props.split('\n').filter((line) => line.startsWith('|'));
    expect(rows.length).toBe(3);
    for (const row of rows) expect(row.split(/(?<!\\)\|/).length).toBe(7);
  });

  it('fences a snippet that holds a three-backtick fence with a longer one', () => {
    expect(main(markdownFamilyInput)).toContain('````markdown\n```md\n# Title\n```\n````');
  });

  it('moves Examples to a linked file over budget, and fails when that is not enough', () => {
    const files = renderFamily(longExamplesInput).files;
    expect(files.map((file) => file.path)).toEqual(['field.md', 'field.examples.md']);
    expect(Buffer.byteLength(files[0]!.content)).toBeLessThanOrEqual(BUDGETS.family);
    expect(files[0]!.content).toContain('[field.examples.md](./field.examples.md)');
    expect(() =>
      renderFamily({
        ...longExamplesInput,
        tokens: Array.from({ length: 5000 }, (_, i) => `--slotted-x-${i}`),
      }),
    ).toThrow(BudgetError);
  });

  it('moves Props to a linked file when the examples alone are not enough', () => {
    const api = Array.from({ length: 300 }, (_, i) => ({
      name: `prop${i}`,
      type: 'string',
      defaultValue: '—',
      appliesTo: 'Legacy',
      description: `Prop ${i} sets one thing on the legacy family.`,
    }));
    const wide = { ...legacyInput, docs: { legacy: { ...legacyInput.docs['legacy']!, api } } };
    const files = renderFamily(wide).files;
    expect(files.map((file) => file.path)).toEqual(['legacy.md', 'legacy.props.md']);
    expect(files[0]!.content).toContain('## Props\n\nSee [legacy.props.md](./legacy.props.md).');
    expect(files[1]!.content).toContain('| `prop299` |');
    for (const file of files)
      expect(untraceableLines(file.content, collectStrings(wide))).toEqual([]);
  });

  it('every line is fixed text or a copy of an input value', () => {
    for (const input of [fieldInput, legacyInput, markdownFamilyInput, longExamplesInput]) {
      for (const file of renderFamily(input).files) {
        expect(untraceableLines(file.content, collectStrings(input))).toEqual([]);
      }
    }
  });

  it('renders a page whose module omits arrays the type declares', () => {
    // Real reference modules are untyped literals: drawer, popover and tooltip carry no `snippets`.
    const sparse = {
      ...legacyInput,
      docs: { legacy: { api: legacyInput.docs['legacy']!.api } as unknown as ReferenceDocs },
    };
    expect(main(sparse).match(/^## .+$/gm)).toEqual(['## Props']);
  });

  it('writes a boolean axis as its values', () => {
    const modal = {
      ...fieldInput,
      contract: {
        ...fieldInput.contract,
        axes: { modal: [true, false] },
        members: { field: { nativeElement: 'div', defaults: { modal: false } } },
      },
    };
    expect(main(modal)).toContain('| `modal` | `true`, `false` | `false` |');
    expect(untraceableLines(main(modal), collectStrings(modal))).toEqual([]);
  });

  it('is deterministic', () => {
    expect(renderFamily(fieldInput)).toEqual(renderFamily(fieldInput));
  });

  it('names the optional peer an application installs to use the family', () => {
    const field = fieldInput.docs['field']!;
    const input = {
      ...fieldInput,
      docs: { field: { ...field, imports: { ...field.imports!, peer: 'echarts' } } },
    };

    const content = main(input);

    expect(content).toContain('Requires `echarts`, which the application installs.');
    expect(untraceableLines(content, collectStrings(input))).toEqual([]);
  });

  it('writes the selector and the export name of an Angular member', () => {
    const angular = {
      ...fieldInput,
      binding: 'angular' as const,
      docs: {
        field: {
          ...fieldInput.docs['field']!,
          imports: {
            source: "import { SlField } from '@slotted/angular/field';",
            selector: '[slField]',
            exportAs: 'slField',
          },
        },
      },
    };
    expect(main(angular)).toContain('Selector: `[slField]` · exportAs: `slField`');
    expect(main(angular)).toContain('```ts\nimport { SlField }');
  });
});

describe('renderIndex', () => {
  it('groups families in the shelf order and lists one line each', () => {
    const index = renderIndex([fieldInput, legacyInput], 'react', NO_CONTENT, [
      { name: 'setup', title: 'Setup', description: 'What to write once.', content: '' },
    ]);
    expect(index).toBe(
      [
        '# Slotted for React',
        '',
        'Each family is documented in `./<family>.md`. Two families fit the task: `./guidelines/choosing.md`.',
        '',
        '## Forms',
        '- field: Label, control, help and error for one input.',
        '',
        '## Layout',
        '- legacy: A family with an old page.',
        '',
        '## Utilities',
        '',
        'Formatting, dates, queries, masks, focus and the language and theme of a region, by task: `./utilities/index.md`. Read it before writing a helper.',
        '',
        '## Foundations',
        '',
        '- `./foundations/setup.md`: What to write once.',
        '',
        '## Tokens',
        '',
        'What each theme token is for, with its default value: `./tokens.md`.',
        '',
      ].join('\n'),
    );
  });

  it('fails when the index exceeds its budget', () => {
    const many = Array.from({ length: 400 }, (_, i) => ({
      ...fieldInput,
      contract: { ...fieldInput.contract, family: `family-${i}` },
    }));
    expect(() => renderIndex(many, 'react', NO_CONTENT, [])).toThrow(BudgetError);
  });

  it('points at the guidelines index and lists each skill when the content has them', () => {
    const skill = parseSkill(
      '---\nname: waiting-states\ndescription: Use when a screen waits.\n---\n',
    );
    const topic = {
      file: 'x.md',
      topic: 'x',
      prefix: 'AF',
      triggers: [],
      families: [],
      frontmatter: '',
      title: 'X',
      intro: '',
      rules: [],
    };
    const index = renderIndex(
      [fieldInput],
      'react',
      {
        ...NO_CONTENT,
        topics: [topic],
        skills: new Map([['waiting-states', skill]]),
      },
      [],
    );
    expect(index).toContain(
      '## Guidelines\n\nRules for composing screens from these families: `./guidelines/index.md`.',
    );
    expect(index).toContain(
      '## Skills\n\nProcedures for whole tasks, each with when it applies: `./skills/index.md`.',
    );
    expect(index).not.toContain('Use when a screen waits.');
  });

  it('uses the shelves the contract schema declares', () => {
    expect([...GROUPS]).toEqual(SCHEMA_GROUPS);
  });
});

describe('renderSkillsIndex', () => {
  it('lists each skill with its path and its description, for the binding', () => {
    const skill = parseSkill(
      '---\nname: waiting-states\ndescription: Use when a screen of {{package}} waits.\n---\n',
    );
    expect(renderSkillsIndex(new Map([['waiting-states', skill]]), 'angular')).toBe(
      [
        '# Skills index',
        '',
        'Each skill, with when it applies. Read a skill before its task.',
        '',
        '- waiting-states: `./waiting-states/SKILL.md` — Use when a screen of @slotted/angular waits.',
        '',
      ].join('\n'),
    );
  });
});

describe('renderAgentsSnippet', () => {
  it('points each binding at its installed path and fits its budget', () => {
    expect(renderAgentsSnippet('react')).toContain(
      'node_modules/@slotted/react/dist/docs/index.md',
    );
    expect(renderAgentsSnippet('angular')).toContain('node_modules/@slotted/angular/docs/index.md');
    for (const binding of ['react', 'angular'] as const) {
      expect(Buffer.byteLength(renderAgentsSnippet(binding))).toBeLessThanOrEqual(BUDGETS.snippet);
      expect(renderAgentsSnippet(binding)).not.toContain('{{');
    }
  });
});

describe('renderFamilyJson', () => {
  it('carries the contract, the reference rows and each block with its verdict', () => {
    const json = renderFamilyJson(fieldInput) as {
      family: string;
      ui: string;
      binding: string;
      examples: { id: string; verdict: string }[];
    };
    expect(json.family).toBe('field');
    expect(json.binding).toBe('react');
    expect(json.examples.map((example) => [example.id, example.verdict])).toEqual([
      ['playground', 'example'],
      ['necessity', 'example'],
      ['placement', 'excerpt'],
    ]);
  });
});

describe('siteExampleErrors', () => {
  it('names every site example that did not compile', () => {
    const broken = { ...fieldInput, verdicts: new Map([['site:necessity', 'excerpt' as const]]) };
    expect(siteExampleErrors([fieldInput, broken])).toEqual([
      'react field: site example necessity does not compile',
    ]);
  });
});

describe('the axes table', () => {
  it('writes a default that is an axis value as code, and one that depends on another axis as words', () => {
    const table = (size: string) =>
      main({
        ...fieldInput,
        contract: {
          ...fieldInput.contract,
          members: {
            ...fieldInput.contract.members,
            field: { ...fieldInput.contract.members['field']!, defaults: { size } },
          },
        },
      })
        .split('## Axes and defaults')[1]!
        .split('\n## ')[0]!;
    expect(table('md')).toContain('| `size` | `sm`, `md`, `lg` | `md` |');
    expect(table('sm on top, md elsewhere')).toContain(
      '| `size` | `sm`, `md`, `lg` | sm on top, md elsewhere |',
    );
  });
});
