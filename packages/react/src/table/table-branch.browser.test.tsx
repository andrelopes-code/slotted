import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';

import { Avatar } from '../avatar';
import { Tag } from '../tag';
import { paint } from '../test/ink';
import {
  Table,
  TableBody,
  TableCell,
  TableContent,
  TableExpander,
  TableMark,
  TableRow,
  TableRowHeader,
  type TableAlign,
  type TableExpanderRoom,
} from './index';

/**
 * A rail leaves the foot of the parent's mark, each child has a branch from it
 * to its own mark, and the rail turns into the branch of the last child. Read
 * on the painted pixels: what is drawn is gradients of the cell's own box.
 */
describe.each([
  ['light', '#fff', '#111'],
  ['dark', '#111', '#f5f5f5'],
])('the branches of a table in %s', (_, ground, text) => {
  it.each(['center', 'start', 'end'] as const)(
    'run from the mark of a parent to the mark of its last child (%s)',
    async (cellAlign) => {
      mount({ cellAlign, ground, text });
      const ink = await reader();
      const rail = center(mark('loans')).x;

      expect(ink.column(rail, foot('loans') + 1, center(mark('car')).y)).toBe(true);
      expect(ink.any(rail, center(mark('car')).y + 2, top('cards') - 1)).toBe(false);
      for (const child of ['home', 'car']) {
        const to = mark(child).getBoundingClientRect().left;
        expect(ink.line(center(mark(child)).y, rail + 1, to - 3), child).toBe(true);
      }
      expect(
        ink.line(center(mark('visa')).y, rail + 1, mark('visa').getBoundingClientRect().left - 3),
      ).toBe(true);
      expect(ink.any(rail, center(mark('visa')).y + 2, top('cash') - 1)).toBe(false);
    },
  );

  it('carry the rail of a parent past the children of a child that is not its last', async () => {
    mount({ deep: true, ground, text });
    await userEvent.click(document.querySelector('[data-value="home"] [data-part="expander"]')!);
    const ink = await reader();
    const rail = center(mark('loans')).x;
    const inner = center(mark('home')).x;

    expect(ink.column(rail, foot('loans') + 1, center(mark('car')).y)).toBe(true);
    expect(ink.column(inner, foot('home') + 1, center(mark('flat')).y)).toBe(true);
    expect(ink.any(inner, center(mark('flat')).y + 2, top('car') - 1)).toBe(false);
  });
});

describe('the marks of a table with branches', () => {
  it('stand in one column per level, folding or not, a step smaller at a child', () => {
    mount({});
    const left = (value: string) => mark(value).getBoundingClientRect().left;
    const size = (value: string) =>
      mark(value).querySelector('[data-ui="avatar"]')!.getBoundingClientRect().width;

    expect(left('loans')).toBe(left('cash'));
    expect(left('home')).toBe(left('visa'));
    expect(size('home')).toBeLessThan(size('loans'));
  });

  describe.each(['ltr', 'rtl'])('of two tables in %s', (dir) => {
    const inset = (scene: SceneProps) => {
      const { container } = mount({ ...scene, dir });
      const table = container.querySelector('[data-ui="table"]')!.getBoundingClientRect();
      const box = container
        .querySelector('[data-value="cash"] [data-part="mark"]')!
        .getBoundingClientRect();

      return dir === 'rtl' ? table.right - box.right : box.left - table.left;
    };

    it('stand in one column where the room of the expander is kept', () => {
      const folding = inset({ expanderRoom: 'always' });

      expect(inset({})).toBe(folding);
      expect(inset({ expanderRoom: 'always', folds: false })).toBe(folding);
    });

    it('stand at the cell padding where no row folds and the room is not kept', () => {
      expect(inset({ folds: false })).toBeLessThan(inset({}));
    });
  });

  it('keep no room in a table with no mark', () => {
    const words = (scene: SceneProps) => {
      const { container } = mount({ ...scene, marks: false });
      const range = document.createRange();
      range.selectNodeContents(container.querySelector('[data-value="cash"] > td')!);

      return range.getBoundingClientRect().left;
    };

    expect(words({ expanderRoom: 'always' })).toBe(words({}));
  });

  it('leave the rows of one height', () => {
    mount({});
    const heights = [...document.querySelectorAll('[data-level]')].map(
      (row) => row.getBoundingClientRect().height,
    );

    expect(Math.max(...heights.slice(2)) - Math.min(...heights.slice(2))).toBeLessThan(1.1);
  });

  it('keep the column when the expander is written after the mark or outside the cell', () => {
    mount({ expander: 'after' });
    const left = (value: string) => mark(value).getBoundingClientRect().left;
    const cell = document.querySelector('[data-value="cash"] > td')!.getBoundingClientRect();

    expect(left('loans')).toBe(left('cash'));
    expect(left('cash') - cell.left).toBeLessThan(24);
  });

  it('start the rail at the expander of a row with no mark', async () => {
    mount({ marks: false });
    const ink = await reader();
    const expander = document.querySelector('[data-value="loans"] [data-part="expander"]')!;
    const box = expander.getBoundingClientRect();
    const last = document.querySelector('[data-value="car"]')!.getBoundingClientRect();

    expect(
      ink.column(box.left + box.width / 2, box.bottom + 1, last.top + last.height / 2 - 1),
    ).toBe(true);
    expect(ink.any(box.left + box.width / 2, last.top + last.height / 2 + 2, last.bottom - 2)).toBe(
      false,
    );
  });

  it('mirror in a right to left table', async () => {
    document.documentElement.dir = 'rtl';
    mount({});
    const ink = await reader();
    const rail = center(mark('loans')).x;
    const to = mark('car').getBoundingClientRect().right;
    document.documentElement.dir = '';

    expect(ink.column(rail, foot('loans') + 1, center(mark('car')).y)).toBe(true);
    expect(ink.line(center(mark('car')).y, to + 3, rail - 1)).toBe(true);
  });
});

describe.each(['ltr', 'rtl'])('an expander with no mark before a taller content in %s', (dir) => {
  it.each(['center', 'start', 'end'] as const)(
    'stands on the branch of its row (%s)',
    async (cellAlign) => {
      mountCodes({ cellAlign, dir, guides: 'branch' });
      const ink = await reader();
      const rail = center(expanderOf('p')).x;
      const own = expanderOf('c').getBoundingClientRect();
      const [from, to] = dir === 'rtl' ? [own.right + 3, rail - 1] : [rail + 1, own.left - 3];

      expect(to - from).toBeGreaterThan(4);
      expect(ink.line(center(expanderOf('c')).y, from, to)).toBe(true);
    },
  );

  it.each(['branch', true, false] as const)(
    'stands on the middle of the content (guides %s)',
    (guides) => {
      mountCodes({ dir, guides });

      expect(Math.abs(center(expanderOf('c')).y - center(tagOf('c')).y)).toBeLessThanOrEqual(1);
    },
  );

  it.each(['start', 'end'] as const)('follows the cell that states %s', async (align) => {
    const place = () => center(expanderOf('c')).y - row('c').top;
    const { unmount } = mountCodes({ cellAlign: align, dir, guides: true, tall: true });
    const stated = place();
    unmount();
    mountCodes({ blockAlign: align, dir, guides: 'branch', tall: true });
    const ink = await reader();
    const rail = center(expanderOf('p')).x;
    const own = expanderOf('c').getBoundingClientRect();
    const [from, to] = dir === 'rtl' ? [own.right + 3, rail - 1] : [rail + 1, own.left - 3];

    expect(place()).toBeCloseTo(stated, 0);
    expect(ink.line(center(expanderOf('c')).y, from, to)).toBe(true);
  });

  it.each(['branch', true] as const)(
    'leaves the content where a row with no expander has it (guides %s)',
    (guides) => {
      mountCodes({ dir, guides });
      const start = (value: string) => {
        const box = tagOf(value).getBoundingClientRect();

        return dir === 'rtl' ? box.right : box.left;
      };

      expect(start('c')).toBeCloseTo(start('leaf'), 1);
    },
  );
});

interface SceneProps {
  readonly cellAlign?: TableAlign;
  readonly deep?: boolean;
  readonly dir?: string;
  readonly expander?: 'before' | 'after';
  readonly expanderRoom?: TableExpanderRoom;
  readonly folds?: boolean;
  readonly ground?: string;
  readonly marks?: boolean;
  readonly text?: string;
}

function mount({
  cellAlign = 'center',
  deep = false,
  dir = 'ltr',
  expander = 'before',
  expanderRoom,
  folds = true,
  ground = '#fff',
  marks = true,
  text = '#111',
}: SceneProps) {
  const lead = (value: string, folds: boolean) => (
    <>
      {folds && expander === 'before' && <TableExpander />}
      {marks && (
        <TableMark>
          <Avatar name={value} size="xs" />
        </TableMark>
      )}
      {folds && expander === 'after' && <TableExpander />}
    </>
  );
  const row = (value: string, level: number, parent?: string, folds = false) => (
    <TableRow level={level} value={value} {...(parent === undefined ? {} : { parent })}>
      <TableCell>
        {lead(value, folds)}
        {value}
      </TableCell>
      <TableCell>
        1,500.00
        {value === 'home' && (
          <>
            <br />a second line
          </>
        )}
      </TableCell>
    </TableRow>
  );

  return render(
    <div
      dir={dir}
      style={
        {
          inlineSize: 400,
          '--slotted-surface': ground,
          '--slotted-text': text,
        } as CSSProperties
      }
    >
      <Table
        cellAlign={cellAlign}
        columns={2}
        defaultExpanded={['loans', 'cards']}
        expanderRoom={expanderRoom}
        guides="branch"
      >
        <TableContent>
          <TableBody>
            {row('loans', 0, undefined, folds)}
            {folds && row('home', 1, 'loans', deep)}
            {deep && row('flat', 2, 'home')}
            {folds && row('car', 1, 'loans')}
            {row('cards', 0, undefined, folds)}
            {folds && row('visa', 1, 'cards')}
            {row('cash', 0)}
          </TableBody>
        </TableContent>
      </Table>
    </div>,
  );
}

interface CodesProps {
  readonly blockAlign?: TableAlign;
  readonly cellAlign?: TableAlign;
  readonly dir: string;
  readonly guides: 'branch' | boolean;
  readonly tall?: boolean;
}

/** Rows whose record is a tag, taller than the line of text it stands on. */
function mountCodes({ blockAlign, cellAlign = 'center', dir, guides, tall = false }: CodesProps) {
  const row = (value: string, level: number, parent?: string, folds = true) => (
    <TableRow level={level} value={value} {...(parent === undefined ? {} : { parent })}>
      <TableRowHeader {...(blockAlign === undefined ? {} : { blockAlign })}>
        {folds && <TableExpander />}
        <Tag size="sm">{value}</Tag>
      </TableRowHeader>
      <TableCell>
        1,500.00
        {tall && (
          <>
            <br />a second line
            <br />a third line
          </>
        )}
      </TableCell>
    </TableRow>
  );

  return render(
    <div
      dir={dir}
      style={{ fontSize: 14, inlineSize: 400, '--slotted-surface': '#fff' } as CSSProperties}
    >
      <Table cellAlign={cellAlign} columns={2} defaultExpanded={['p']} guides={guides}>
        <TableContent aria-label="Codes">
          <TableBody>
            {row('p', 0)}
            {row('c', 1, 'p')}
            {row('leaf', 1, 'p', false)}
          </TableBody>
        </TableContent>
      </Table>
    </div>,
  );
}

function row(value: string) {
  return document.querySelector(`[data-value="${value}"]`)!.getBoundingClientRect();
}

function expanderOf(value: string) {
  return document.querySelector(`[data-value="${value}"] [data-part="expander"]`)!;
}

function tagOf(value: string) {
  return document.querySelector(`[data-value="${value}"] [data-ui="tag"]`)!;
}

function mark(value: string) {
  return document.querySelector(`[data-value="${value}"] [data-part="mark"]`)!;
}

function top(value: string) {
  return mark(value).getBoundingClientRect().top;
}

function foot(value: string) {
  return mark(value).getBoundingClientRect().bottom;
}

function center(element: Element) {
  const box = element.getBoundingClientRect();

  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/** Where the painted page is not its ground, read with a pixel of slack for the snap. */
async function reader() {
  const { data, origin, width } = await paint();
  const luminance = (x: number, y: number) => {
    const at = (Math.floor(y + origin.y) * width + Math.floor(x + origin.x)) * 4;
    return 0.2126 * data[at]! + 0.7152 * data[at + 1]! + 0.0722 * data[at + 2]!;
  };
  const table = document.querySelector('[data-ui="table"]')!.getBoundingClientRect();
  const ground = luminance(table.right - 4, table.top + 4);
  const inked = (x: number, y: number) => Math.abs(luminance(x, y) - ground) > 25;
  const steps = (from: number, to: number) =>
    Array.from({ length: Math.max(0, Math.floor(to - from)) }, (_, step) => from + step);

  return {
    column: (x: number, from: number, to: number) =>
      [x - 1, x, x + 0.5].some((at) => steps(from, to).every((y) => inked(at, y))),
    line: (y: number, from: number, to: number) =>
      [y - 1, y, y + 0.5].some((at) => steps(from, to).every((x) => inked(x, at))),
    any: (x: number, from: number, to: number) =>
      [x - 1, x, x + 0.5].some((at) =>
        // The rule between two rows is not a rail.
        steps(from, to).some((y) => inked(at, y) && !inked(at - 4, y)),
      ),
  };
}

/**
 * A build that minifies with lightningcss wraps each selector list holding
 * `:has()` or `:dir()` in `:is()`, which takes its most specific member's
 * specificity. A root row with no expander then reserved the target size, 24
 * pixels, for a 36-pixel mark, and its text overlapped the mark. The wrapping
 * is done here on the page's own rules, as the minifier does it in a build.
 */
describe('a root row with a mark larger than the target, after a minifier wraps the lists', () => {
  it('reserves the mark as it does before', () => {
    const root = document.documentElement.style;
    root.setProperty('--slotted-table-mark-size', 'calc(var(--slotted-target-min, 24px) * 1.5)');
    const { container } = mount({ expanderRoom: 'always' });
    const cell = () => container.querySelector<HTMLElement>('[data-value="cash"] > :first-child')!;
    const shipped = getComputedStyle(cell()).paddingInlineStart;

    const restore = wrapListsLikeAMinifier();
    const minified = getComputedStyle(cell()).paddingInlineStart;
    restore();
    root.removeProperty('--slotted-table-mark-size');

    expect(parseFloat(shipped)).toBeGreaterThan(36);
    expect(minified).toBe(shipped);
  });
});

/** Wraps every multi-selector list holding `:has()` or `:dir()` in `:is()`; returns the undo. */
function wrapListsLikeAMinifier(): () => void {
  const changed: [CSSStyleRule, string][] = [];
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        const text = rule.selectorText;
        if (/:has\(|:dir\(/.test(text) && topLevelComma(text)) {
          changed.push([rule, text]);
          rule.selectorText = `:is(${text})`;
        }
      } else if ('cssRules' in rule) {
        visit((rule as CSSGroupingRule).cssRules);
      }
    }
  };
  for (const sheet of document.styleSheets) visit(sheet.cssRules);

  return () => {
    for (const [rule, text] of changed) rule.selectorText = text;
  };
}

function topLevelComma(selector: string): boolean {
  let depth = 0;
  for (const char of selector) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (char === ',' && depth === 0) return true;
  }

  return false;
}
