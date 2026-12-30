import { describe, expect, it } from 'vitest';

import { prepareMarkdown } from './markdown';
import type { MarkdownElement, MarkdownNode } from './markdown';
import { parseMarkdown } from './parse';

/** The tree without what a reader of the test does not need. */
const shape = (node: MarkdownNode): unknown => {
  const { children, type, value, ...rest } = node;
  const out: Record<string, unknown> = { type };
  if (value !== undefined) out['value'] = value;
  for (const field of ['depth', 'ordered', 'start', 'spread', 'url', 'lang'] as const) {
    if (rest[field] !== undefined && rest[field] !== null) out[field] = rest[field];
  }
  if (children) out['children'] = children.map(shape);
  return out;
};

const text = (value: string) => ({ type: 'text', value });

describe('parseMarkdown', () => {
  it('reads a list with a strong and a link', () => {
    expect(shape(parseMarkdown('- **a** [b](/c)'))).toEqual({
      type: 'root',
      children: [
        {
          type: 'list',
          ordered: false,
          spread: false,
          children: [
            {
              type: 'listItem',
              spread: false,
              children: [
                {
                  type: 'paragraph',
                  children: [
                    { type: 'strong', children: [text('a')] },
                    text(' '),
                    { type: 'link', url: '/c', children: [text('b')] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });
  });

  it('reads an image into an image node, and keeps its syntax as text outside the allowlist', () => {
    const [paragraph] = parseMarkdown('![a *b*](b.png "c")').children ?? [];

    expect(paragraph?.children).toEqual([{ type: 'image', url: 'b.png', title: 'c', alt: 'a b' }]);
    expect(shape(parseMarkdown('![a](b.png)', { allow: ['paragraph', 'text', 'link'] }))).toEqual({
      type: 'root',
      children: [
        {
          type: 'paragraph',
          children: [text('!'), { type: 'link', url: 'b.png', children: [text('a')] }],
        },
      ],
    });
  });

  it('keeps the syntax of a type outside the allowlist as text', () => {
    const allow = ['paragraph', 'text', 'list', 'listItem', 'strong', 'link'];
    expect(shape(parseMarkdown('# t', { allow }))).toEqual({
      type: 'root',
      children: [{ type: 'paragraph', children: [text('# t')] }],
    });
    expect(shape(parseMarkdown('*a* `b`', { allow }))).toEqual({
      type: 'root',
      children: [{ type: 'paragraph', children: [text('*a* `b`')] }],
    });
  });

  it('reads headings, fences, quotes, rules and ordered lists', () => {
    const tree = parseMarkdown(
      '## Title\n\n```ts\nconst a = 1;\n```\n\n> quoted *word*\n\n---\n\n3. three\n4. four',
    );
    expect(shape(tree)).toEqual({
      type: 'root',
      children: [
        { type: 'heading', depth: 2, children: [text('Title')] },
        { type: 'code', lang: 'ts', value: 'const a = 1;' },
        {
          type: 'blockquote',
          children: [
            {
              type: 'paragraph',
              children: [text('quoted '), { type: 'emphasis', children: [text('word')] }],
            },
          ],
        },
        { type: 'thematicBreak' },
        {
          type: 'list',
          ordered: true,
          start: 3,
          spread: false,
          children: [
            {
              type: 'listItem',
              spread: false,
              children: [{ type: 'paragraph', children: [text('three')] }],
            },
            {
              type: 'listItem',
              spread: false,
              children: [{ type: 'paragraph', children: [text('four')] }],
            },
          ],
        },
      ],
    });
  });

  it('nests a list by indentation, and reads a loose list', () => {
    const tree = parseMarkdown('- a\n  - b\n\n- c');
    const list = tree.children?.[0] as MarkdownNode;
    expect(list.spread).toBe(true);
    const first = list.children?.[0] as MarkdownNode;
    expect(first.children?.map((child) => child.type)).toEqual(['paragraph', 'list']);
    expect(list.children).toHaveLength(2);
  });

  it('reads code spans, escapes, emphasis inside strong and hard breaks', () => {
    expect(shape(parseMarkdown('**a *b* c** `x*y*` \\*z\\*  \nnext'))).toEqual({
      type: 'root',
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'strong',
              children: [text('a '), { type: 'emphasis', children: [text('b')] }, text(' c')],
            },
            text(' '),
            { type: 'inlineCode', value: 'x*y*' },
            text(' *z*'),
            { type: 'break' },
            text('next'),
          ],
        },
      ],
    });
  });

  it('leaves an unclosed delimiter and an unfinished link as text', () => {
    expect(shape(parseMarkdown('**a [b](c snake_case_word'))).toEqual({
      type: 'root',
      children: [{ type: 'paragraph', children: [text('**a [b](c snake_case_word')] }],
    });
  });
  describe('a GFM table', () => {
    const cell = (value: string) => ({ type: 'tableCell', children: value ? [text(value)] : [] });
    const row = (...values: string[]) => ({ type: 'tableRow', children: values.map(cell) });

    it('reads the header, the alignment of each column and the body rows', () => {
      const tree = parseMarkdown('| a | b |\n| :--- | ---: |\n| 1 | 2 |');
      expect(tree.children).toHaveLength(1);
      expect(tree.children?.[0]?.align).toEqual(['left', 'right']);
      expect(shape(tree)).toEqual({
        type: 'root',
        children: [{ type: 'table', children: [row('a', 'b'), row('1', '2')] }],
      });
    });

    it('leaves a pipe block without a delimiter row as a paragraph', () => {
      expect(shape(parseMarkdown('| a | b |\n| c | d |'))).toEqual({
        type: 'root',
        children: [{ type: 'paragraph', children: [text('| a | b |\n| c | d |')] }],
      });
    });

    it('leaves a delimiter row of another cell count as text', () => {
      expect(parseMarkdown('| a | b |\n| --- |').children?.[0]?.type).toBe('paragraph');
    });

    it('ends the paragraph above it, and reads center, escaped pipes and short and long rows', () => {
      const tree = parseMarkdown(
        'Totals:\n| a | b \\| c |\n|:-:|-|\n| 1 |\n| 2 | 3 | 4 |\n\nAfter',
      );
      expect(tree.children?.map((node) => node.type)).toEqual(['paragraph', 'table', 'paragraph']);
      expect(tree.children?.[1]?.align).toEqual(['center', null]);
      expect(shape(tree.children?.[1] as MarkdownNode)).toEqual({
        type: 'table',
        children: [row('a', 'b | c'), row('1', ''), row('2', '3')],
      });
    });

    it('stays text when `table` is outside the allowlist', () => {
      const tree = parseMarkdown('| a |\n| - |', { allow: ['paragraph', 'text'] });
      expect(tree.children?.[0]?.type).toBe('paragraph');
    });
  });

  /*
   * Text anyone can post: each source below held the tab for seconds, or for
   * good, while the reader's page waited for the parser.
   */
  describe('a hostile source', () => {
    it.each([
      ['emphasis never closed', '**a *b '.repeat(20_000)],
      ['images never closed', '!['.repeat(60_000)],
      ['links never closed', '[a]('.repeat(40_000)],
      ['a link destination of spaces', `[a](${' '.repeat(60_000)}`],
      [
        'code spans of many lengths',
        Array.from({ length: 600 }, (_, n) => '`'.repeat(n + 1)).join(' '),
      ],
      ['a paragraph of many lines', 'a line\n'.repeat(60_000)],
      ['a table of many columns', `|${'a|'.repeat(20_000)}\n|${'-|'.repeat(20_000)}`],
      [
        'a table of many columns and rows',
        `|${'a|'.repeat(5_000)}\n|${'-|'.repeat(5_000)}\n${'a\n'.repeat(5_000)}`,
      ],
      ['a fence of spaces', `\`\`\`${' '.repeat(60_000)}\u2028`],
      ['a fence of backticks', `${'`'.repeat(60_000)}a${'b'.repeat(60_000)}`],
      ['a heading of spaces', `# a${' '.repeat(60_000)}b`],
      ['equal headings', '# a\n'.repeat(20_000)],
    ])('reads %s in one pass', { timeout: 1500 }, (_, source) => {
      expect(prepareMarkdown(parseMarkdown(source)).empty).toBe(false);
    });

    it.each([
      ['quotes', '>'.repeat(5_000) + ' a'],
      ['lists', '- '.repeat(5_000) + 'a'],
      ['links', '['.repeat(5_000) + 'a' + '](u)'.repeat(5_000)],
      ['images', '!['.repeat(5_000) + 'a' + '](u)'.repeat(5_000)],
      ['emphasis', '*a _b '.repeat(5_000) + 'c_ d* '.repeat(5_000)],
    ])('keeps the text of %s nested past the limit', (_, source) => {
      const document = prepareMarkdown(parseMarkdown(source));

      expect(depth(document.children)).toBeLessThan(80);
      expect(JSON.stringify(document.children)).toContain('a');
    });

    it('keeps the text of a tree nested past the limit by an adapter', () => {
      let node: MarkdownNode = { type: 'text', value: 'deep' };
      for (let level = 0; level < 20_000; level += 1)
        node = { type: 'blockquote', children: [node] };

      const document = prepareMarkdown({ type: 'root', children: [node] });

      expect(depth(document.children)).toBeLessThan(80);
      expect(JSON.stringify(document.children)).toContain('deep');
    });
  });

  it('closes emphasis outside the link it holds, and links no link inside another', () => {
    expect(shape(parseMarkdown('*a [b*](u) c*'))).toEqual({
      type: 'root',
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'emphasis',
              children: [
                text('a '),
                { type: 'link', url: 'u', children: [text('b*')] },
                text(' c'),
              ],
            },
          ],
        },
      ],
    });
    expect(shape(parseMarkdown('[a [b](u)](v)'))).toEqual({
      type: 'root',
      children: [
        {
          type: 'paragraph',
          children: [text('[a '), { type: 'link', url: 'u', children: [text('b')] }, text('](v)')],
        },
      ],
    });
  });

  it('reads the info of a fence, and backticks in it only after tildes', () => {
    const fence = (source: string) => {
      const [first] = parseMarkdown(`${source}\nx`).children ?? [];
      return first?.type === 'code' ? [first.lang, first.meta] : first?.type;
    };

    expect(fence('```ts {1} title="a"')).toEqual(['ts', '{1} title="a"']);
    expect(fence('```ts\u00a0{1}')).toEqual(['ts', '{1}']);
    expect(fence('~~~ts `a`')).toEqual(['ts', '`a`']);
    expect(fence('~~~`a')).toEqual(['`a', null]);
    expect(fence('```')).toEqual([null, null]);
    expect(fence('```ts `a`')).toBe('paragraph');
    expect(fence('```a```')).toBe('paragraph');
  });

  it('reads the forms of a link destination', () => {
    const link = (source: string) => {
      const [first] = parseMarkdown(source).children?.[0]?.children ?? [];
      return first?.type === 'link' ? [first.url, first.title] : null;
    };

    expect(link('[a](<b c>)')).toEqual(['b c', null]);
    expect(link('[a](b(c)d "t")')).toEqual(['b(c)d', 't']);
    expect(link("[a]( b\\) 'it\\'s' )")).toEqual(['b)', "it's"]);
    expect(link('[a]()')).toEqual(['', null]);
    expect(link('[a](b c)')).toBeNull();
    expect(link('[a](b "t)')).toBeNull();
  });
});

/** How many elements stand inside one another at the deepest place. */
function depth(elements: readonly MarkdownElement[]): number {
  let level = 0;
  let current: readonly MarkdownElement[] = elements;
  while (current.length > 0) {
    level += 1;
    current = current.flatMap((element) =>
      'children' in element ? (element.children as readonly MarkdownElement[]) : [],
    );
  }

  return level;
}
