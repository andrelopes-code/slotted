import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import type { ListActionsColumn, ListColumns } from '@slotted/angular/list';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { SlListItem } from './list-item';
import { SlListItemContent } from './list-item-content';
import type { ListItemTone } from './list-item-defaults';
import {
  SlListItemActions,
  SlListItemBody,
  SlListItemEnd,
  SlListItemLabel,
  SlListItemMeta,
} from './list-item-parts';

interface Month {
  label: string;
  meta?: string;
  amount: string;
  bar?: boolean;
  menu?: boolean;
  tone?: ListItemTone;
}

const MONTHS: Month[] = [
  {
    label: 'September 2026',
    meta: 'The bank reports $ 88.56 more than due',
    amount: '$ 3,729.13',
    bar: true,
  },
  {
    label: 'August 2026',
    meta: 'Partly paid · $ 312.40 left',
    amount: '$ 1,813.64',
    tone: 'warning',
  },
  { label: 'June 2026', amount: '$ 12,385.49', bar: true, menu: true },
];

@Component({
  imports: [
    SlIconButton,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemEnd,
    SlListItemLabel,
    SlListItemMeta,
  ],
  template: `
    <div [style.inline-size.px]="width()">
      <ul slList variant="ruled" [columns]="columns()" [actionsColumn]="actionsColumn()">
        @for (month of months(); track month.label) {
          <li slListItem endPlacement="beside" [tone]="month.tone ?? 'secondary'">
            <div slListItemContent>
              <div slListItemBody>
                <span slListItemLabel>{{ month.label }}</span>
              </div>
              <div slListItemEnd>
                @if (month.bar) {
                  <span
                    data-testid="bar"
                    style="display: block; inline-size: 3rem; block-size: 4px"
                  ></span>
                }
                <span data-testid="amount">{{ month.amount }}</span>
              </div>
              @if (month.meta) {
                <div slListItemMeta>{{ month.meta }}</div>
              }
            </div>
            @if (month.menu) {
              <div slListItemActions>
                <button slIconButton variant="ghost" [attr.aria-label]="'More for ' + month.label">
                  <span slIcon><svg slGlyph name="ellipsis"></svg></span>
                </button>
              </div>
            }
          </li>
        }
      </ul>
    </div>
  `,
})
class Statement {
  readonly width = input(390);
  readonly columns = input<ListColumns | undefined>(undefined);
  readonly actionsColumn = input<ListActionsColumn | undefined>(undefined);
  readonly months = input<Month[]>(MONTHS);
}

function mount(inputs: {
  width: number;
  columns?: ListColumns;
  actionsColumn?: ListActionsColumn;
  months?: Month[];
}) {
  const fixture = TestBed.createComponent(Statement);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
}

const all = (id: string) =>
  [...document.querySelectorAll(`[data-testid="${id}"]`)].map((node) =>
    node.getBoundingClientRect(),
  );
const spread = (values: number[]) => Math.max(...values) - Math.min(...values);

afterEach(async () => {
  await page.viewport(412, 915);
});

/** The twin of `list-item-meta.browser.test.tsx` in `@slotted/react`. */
describe('a list item meta line', () => {
  it('runs under the label and the end, as wide as the content box, on one line', async () => {
    await page.viewport(320, 700);
    mount({ width: 290, months: [MONTHS[0]!] });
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
    mount({ width: 390, months: [MONTHS[1]!] });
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

describe('a list with shared columns', () => {
  it('stands every bar in one column and ends every amount on one line', () => {
    mount({ width: 390, columns: 'shared' });

    expect(new Set(all('bar').map((bar) => bar.left)).size).toBe(1);
    expect(spread(all('amount').map((amount) => amount.right))).toBeLessThanOrEqual(0.5);
  });
});

describe('a list that reserves its actions column', () => {
  it('ends the amounts of rows with and without actions on one line', () => {
    mount({ width: 390, actionsColumn: 'reserve' });

    expect(spread(all('amount').map((amount) => amount.right))).toBeLessThanOrEqual(0.5);
  });

  it('keeps the column at a narrow width with no shape on the reserved part', () => {
    mount({ width: 300, actionsColumn: 'reserve' });

    expect(spread(all('amount').map((amount) => amount.right))).toBeLessThanOrEqual(0.5);
  });

  it('draws the reserved part empty, hidden, as wide as the default control and the inset', () => {
    mount({ width: 390, actionsColumn: 'reserve' });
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
});
