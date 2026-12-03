import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { IconButton } from '../button';
import { Glyph, Icon } from '../icon';
import { List } from '../list';
import type { ListActionsColumn, ListColumns } from '../list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemButton,
  ListItemContent,
  ListItemEnd,
  ListItemLabel,
  ListItemMeta,
} from './index';
import type { ListItemTone } from './index';

interface Month {
  label: string;
  meta?: string;
  amount: string;
  bar?: number;
  menu?: boolean;
  tone?: ListItemTone;
}

const MONTHS: Month[] = [
  {
    label: 'September 2026',
    meta: 'The bank reports $ 88.56 more than due',
    amount: '$ 3,729.13',
    bar: 80,
  },
  {
    label: 'August 2026',
    meta: 'Partly paid · $ 312.40 left',
    amount: '$ 1,813.64',
    tone: 'warning',
  },
  { label: 'June 2026', amount: '$ 12,385.49', bar: 40, menu: true },
];

interface StatementProps {
  width: number;
  columns?: ListColumns;
  actionsColumn?: ListActionsColumn;
  months?: Month[];
}

function Statement({ width, columns, actionsColumn, months = MONTHS }: StatementProps) {
  return (
    <div style={{ inlineSize: width }}>
      <List
        variant="ruled"
        {...(columns ? { columns } : {})}
        {...(actionsColumn ? { actionsColumn } : {})}
      >
        {months.map((month) => (
          <ListItem endPlacement="beside" key={month.label} tone={month.tone ?? 'secondary'}>
            <ListItemContent>
              <ListItemBody>
                <ListItemLabel>{month.label}</ListItemLabel>
              </ListItemBody>
              <ListItemEnd>
                {month.bar === undefined ? null : (
                  <span
                    data-testid="bar"
                    style={{ display: 'block', inlineSize: '3rem', blockSize: 4 }}
                  />
                )}
                <span data-testid="amount">{month.amount}</span>
              </ListItemEnd>
              {month.meta === undefined ? null : <ListItemMeta>{month.meta}</ListItemMeta>}
            </ListItemContent>
            {month.menu ? (
              <ListItemActions>
                <IconButton aria-label={`More for ${month.label}`} variant="ghost">
                  <Icon>
                    <Glyph name="ellipsis" />
                  </Icon>
                </IconButton>
              </ListItemActions>
            ) : null}
          </ListItem>
        ))}
      </List>
    </div>
  );
}

const all = (id: string) =>
  [...document.querySelectorAll(`[data-testid="${id}"]`)].map((node) =>
    node.getBoundingClientRect(),
  );

afterEach(async () => {
  await page.viewport(412, 915);
});

/*
 * A description lives in the body's column, so on a 320 px row with an
 * amount at the end a status sentence got the body's width alone: 200.75 px
 * of a 264 px content box.
 */
describe('a list item meta line', () => {
  it('runs under the label and the end, as wide as the content box, on one line', async () => {
    await page.viewport(320, 700);
    render(<Statement months={[MONTHS[0]!]} width={290} />);
    const content = document.querySelector<HTMLElement>('[data-part="content"]')!;
    const meta = document.querySelector<HTMLElement>('[data-part="meta"]')!;
    const label = document.querySelector<HTMLElement>('[data-part="label"]')!;
    const style = getComputedStyle(content);
    const inner = {
      left: content.getBoundingClientRect().left + Number.parseFloat(style.paddingLeft),
      right: content.getBoundingClientRect().right - Number.parseFloat(style.paddingRight),
    };

    expect(meta.getBoundingClientRect().left).toBeCloseTo(inner.left, 1);
    expect(meta.getBoundingClientRect().right).toBeCloseTo(inner.right, 1);
    expect(meta.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      label.getBoundingClientRect().bottom,
    );
    expect(meta.scrollWidth).toBeLessThanOrEqual(meta.clientWidth);
    expect(meta.getClientRects()).toHaveLength(1);
  });

  it('takes the tone with the end, and leaves the label in the text color', () => {
    render(<Statement months={[MONTHS[1]!]} width={390} />);
    const color = (part: string) =>
      getComputedStyle(document.querySelector(`[data-part="${part}"]`)!).color;
    const probe = document.createElement('span');
    probe.style.color = 'var(--slotted-tone-warning-text)';
    document.body.append(probe);
    const warning = getComputedStyle(probe).color;
    probe.style.color = 'var(--slotted-text)';
    const text = getComputedStyle(probe).color;
    probe.remove();

    expect({ end: color('end'), meta: color('meta'), label: color('label') }).toEqual({
      end: warning,
      meta: warning,
      label: text,
    });
  });
});

/*
 * A row with a fixed height taller than its two lines stretched the two
 * tracks to share the extra height: the label stood near the top and the
 * meta line near the bottom, eleven pixels apart.
 */
describe('a list item meta line in a row taller than its two lines', () => {
  it('stays under the label, the pair centred in the row', async () => {
    await page.viewport(390, 844);
    render(
      <List
        aria-label="Plans"
        variant="framed"
        size="lg"
        style={
          {
            '--slotted-list-item-min-block-size-lg': '4rem',
            '--slotted-list-item-padding-block-lg': '0',
          } as CSSProperties
        }
      >
        <ListItem endPlacement="beside">
          <ListItemButton>
            <ListItemBody>
              <ListItemLabel>Car insurance 2026/2027</ListItemLabel>
            </ListItemBody>
            <ListItemEnd>$261.80</ListItemEnd>
            <ListItemMeta>5 of 10 · $1,309.00 left</ListItemMeta>
          </ListItemButton>
        </ListItem>
      </List>,
    );
    const box = (part: string) =>
      document.querySelector(`[data-part="${part}"]`)!.getBoundingClientRect();
    const row = document.querySelector('[data-ui="list-item"]')!.getBoundingClientRect();
    const gap = Number.parseFloat(
      getComputedStyle(document.querySelector('[data-part="meta"]')!).marginBlockStart,
    );

    expect(row.height).toBeGreaterThan(box('meta').bottom - box('label').top + 8);
    expect(Math.abs(box('meta').top - box('label').bottom - gap)).toBeLessThanOrEqual(1);
    expect(
      Math.abs(box('label').top - row.top - (row.bottom - box('meta').bottom)),
    ).toBeLessThanOrEqual(1);
  });
});

describe('a list with shared columns', () => {
  it('stands every bar in one column and ends every amount on one line', () => {
    render(<Statement columns="shared" width={390} />);
    const bars = all('bar');
    const amounts = all('amount');

    expect(new Set(bars.map((bar) => bar.left)).size).toBe(1);
    expect(
      Math.max(...amounts.map((a) => a.right)) - Math.min(...amounts.map((a) => a.right)),
    ).toBeLessThanOrEqual(0.5);
  });
});

/*
 * A row without actions ran its end to the row's edge, so at 390 px the
 * amounts of rows with a menu and of a row without one ended 47 px apart.
 */
describe('a list that reserves its actions column', () => {
  it('ends the amounts of rows with and without actions on one line', () => {
    render(<Statement actionsColumn="reserve" width={390} />);
    const rights = all('amount').map((amount) => amount.right);

    expect(Math.max(...rights) - Math.min(...rights)).toBeLessThanOrEqual(0.5);
  });

  it('keeps the column at a narrow width with no shape on the reserved part', () => {
    render(<Statement actionsColumn="reserve" width={300} />);
    const rights = all('amount').map((amount) => amount.right);

    expect(Math.max(...rights) - Math.min(...rights)).toBeLessThanOrEqual(0.5);
  });

  it('draws the reserved part empty, hidden, as wide as the default control and the inset', () => {
    render(<Statement actionsColumn="reserve" width={390} />);
    const reserved = [...document.querySelectorAll<HTMLElement>('[data-reserved]')].filter((node) =>
      node.checkVisibility(),
    );
    const real = document.querySelector<HTMLElement>('[data-part="actions"]:not([data-reserved])')!;

    expect(reserved).toHaveLength(2);
    for (const part of reserved) {
      expect(part.getAttribute('aria-hidden')).toBe('true');
      expect(part.childNodes).toHaveLength(0);
      expect(part.getBoundingClientRect().width).toBeCloseTo(real.getBoundingClientRect().width, 1);
    }
  });

  it('takes the published inline size, which a heading outside the list reads too', () => {
    const { container } = render(
      <div style={{ ['--slotted-list-item-actions-inline-size' as string]: '72px' }}>
        <Statement actionsColumn="reserve" width={390} />
      </div>,
    );
    const parts = [...container.querySelectorAll<HTMLElement>('[data-part="actions"]')].filter(
      (node) => node.checkVisibility(),
    );
    const rights = all('amount').map((amount) => amount.right);

    expect(parts.map((part) => part.getBoundingClientRect().width)).toEqual([72, 72, 72]);
    expect(Math.max(...rights) - Math.min(...rights)).toBeLessThanOrEqual(0.5);
  });
});
