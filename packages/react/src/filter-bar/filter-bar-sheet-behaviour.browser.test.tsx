import { render } from '@testing-library/react';
import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { FilterBar } from './index';
import type { FilterBarField } from './index';

afterEach(async () => {
  vi.restoreAllMocks();
  await cdp().send('Emulation.setEmulatedMedia', { features: [] });
  await page.viewport(412, 915);
});

describe('the sheet presentation', () => {
  it('closes only the drawer on top on Escape, and gives focus back to what opened each', async () => {
    render(<FilterBar fields={FIELDS} presentation="sheet" />);
    const trigger = summary();

    await userEvent.click(trigger);
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();
    await userEvent.click(rows()[0]!);
    await expect.poll(() => list()).not.toBeNull();
    await settle();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => list()).toBeNull();
    expect(rows()).toHaveLength(3);
    await expect.poll(() => document.activeElement).toBe(rows()[0]);

    await userEvent.keyboard('{Escape}');

    await expect.poll(() => rows()).toHaveLength(0);

    await settle();
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('draws placeholders while a list loads, its failure with Try again, and a miss with Clear search', async () => {
    const onRetry = vi.fn();
    const { rerender } = render(<StatusBar status="loading" onRetry={onRetry} />);
    await openList(0);

    expect(list()!.querySelectorAll('[data-part="sheet-placeholder"]')).toHaveLength(7);
    expect(options()).toHaveLength(0);

    rerender(<StatusBar status="error" onRetry={onRetry} />);
    const failure = list()!.querySelector('[data-part="sheet-notice"]')!;

    expect(failure.textContent).toContain('Account could not be loaded');
    await userEvent.click(failure.querySelector('button')!);
    expect(onRetry).toHaveBeenCalledOnce();

    rerender(<StatusBar status="ready" onRetry={onRetry} />);
    await userEvent.fill(list()!.querySelector('input')!, 'zzz');
    const miss = list()!.querySelector('[data-part="sheet-notice"]')!;

    expect(miss.textContent).toContain('Nothing matches “zzz”');
    await userEvent.click(miss.querySelector('button')!);
    expect(list()!.querySelector('input')!.value).toBe('');
    expect(options().length).toBeGreaterThan(0);
  });

  it('lists options under their group headings, with the all option first and chosen while empty', async () => {
    render(
      <FilterBar fields={FIELDS} messages={{ groupLabels: { a: 'Daily' } }} presentation="sheet" />,
    );
    await openList(0);

    const headings = [...list()!.querySelectorAll('[data-part="sheet-group"]')].map(
      (heading) => heading.textContent,
    );

    expect(headings).toEqual(['Daily', 'b']);
    expect(options()[0]!.textContent).toContain('All');
    expect(options()[0]!.getAttribute('aria-checked')).toBe('true');
    expect(options()[1]!.textContent).toContain('Checking');
    expect(options()[1]!.querySelector('[data-part="sheet-option-context"]')!.textContent).toBe(
      'Bank',
    );
  });

  it('edits a draft under apply="manual", which the primary action applies and any other close drops', async () => {
    const onValueChange = vi.fn();
    render(
      <FilterBar
        apply="manual"
        fields={FIELDS}
        onValueChange={onValueChange}
        presentation="sheet"
      />,
    );
    await openList(0);

    await userEvent.click(options()[1]!);
    await expect.poll(() => list()).toBeNull();

    expect(onValueChange).not.toHaveBeenCalled();
    expect(values()[0]).toBe('Checking');

    await userEvent.keyboard('{Escape}');
    await expect.poll(() => rows()).toHaveLength(0);
    await settle();
    await openList(0);
    await userEvent.click(options()[1]!);
    await expect.poll(() => list()).toBeNull();
    await userEvent.click(part('sheet-show'));

    expect(onValueChange).toHaveBeenCalledOnce();
    expect(onValueChange.mock.calls[0]![1].reason).toBe('submit');
  });

  it('clears every field it shows from its header, and keeps a hidden field and the query', async () => {
    const onValueChange = vi.fn();
    const hidden: FilterBarField = {
      key: 'note',
      kind: 'text',
      label: 'Note',
      sheet: { hidden: true },
    };
    render(
      <FilterBar
        defaultQuery="paid"
        defaultValue={and(
          { field: 'account', filter: setFilter(['c']) },
          {
            field: 'note',
            filter: {
              conditions: [{ operator: 'contains', value: 'x' }],
              join: 'and',
              kind: 'text',
            },
          },
        )}
        fields={[...FIELDS, hidden]}
        onValueChange={onValueChange}
        presentation="sheet"
      />,
    );
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();

    await userEvent.click(part('sheet-clear'));

    expect(onValueChange).toHaveBeenCalledOnce();
    expect(onValueChange.mock.calls[0]![0]).toEqual(
      and({
        field: 'note',
        filter: { conditions: [{ operator: 'contains', value: 'x' }], join: 'and', kind: 'text' },
      }),
    );
    expect(document.querySelector('[data-part="sheet-clear"]')).toBeNull();
    expect(document.querySelector<HTMLInputElement>('[data-part="search"] input')!.value).toBe(
      'paid',
    );
  });

  it('shows a tree it cannot write as read-only rows, with the builder one press away', async () => {
    const onValueChange = vi.fn();
    const tree: FilterGroup = {
      join: 'or',
      rules: [
        { field: 'account', filter: setFilter(['c']) },
        { field: 'tag', filter: setFilter(['t1']) },
      ],
    };
    render(<FilterBar defaultValue={tree} fields={FIELDS} onValueChange={onValueChange} />);
    await page.viewport(393, 852);
    await userEvent.click(summary());
    await expect.poll(() => document.querySelectorAll('[data-part="sheet-row"]')).toHaveLength(3);
    await settle();

    expect(document.querySelector('[data-part="sheet-locked"]')).not.toBeNull();
    expect(document.querySelectorAll('button[data-part="sheet-row"]')).toHaveLength(0);

    await userEvent.click(part('sheet-more'));

    await expect.poll(() => document.querySelector('[data-part="builder"]')).not.toBeNull();
  });

  it('offers the builder from the footer of an automatic sheet on a fine pointer, and not on a touch screen', async () => {
    await page.viewport(393, 852);
    const { unmount } = render(<FilterBar fields={FIELDS} />);
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();

    expect(document.querySelector('[data-part="sheet-more"]')).toBeNull();

    unmount();
    /* The headless browser has no pointer to emulate as fine: the one query answers yes. */
    const real = window.matchMedia.bind(window);
    vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
      query === '(pointer: fine)' ? real('all') : real(query),
    );
    render(<FilterBar fields={FIELDS} />);
    await userEvent.click(summary());
    await expect.poll(() => document.querySelector('[data-part="sheet-more"]')).not.toBeNull();
    await settle();
    await userEvent.click(part('sheet-more'));

    await expect.poll(() => document.querySelector('[data-part="builder"]')).not.toBeNull();
    expect(rows()).toHaveLength(0);
  });

  it('draws a field’s sheet.editor in its screen and applies the rule it writes', async () => {
    const onValueChange = vi.fn();
    const field: FilterBarField = {
      key: 'amount',
      kind: 'number',
      label: 'Amount',
      sheet: {
        editor: ({ onValueChange: write }) => (
          <button
            data-testid="ten"
            onClick={() =>
              write({
                conditions: [{ operator: 'equals', value: 10 }],
                join: 'and',
                kind: 'number',
              })
            }
            type="button"
          >
            Ten
          </button>
        ),
        format: (value) => `$${String(value)}`,
        operator: 'equals',
      },
    };
    render(<FilterBar fields={[field]} onValueChange={onValueChange} presentation="sheet" />);
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(1);
    await settle();
    await userEvent.click(rows()[0]!);
    await expect.poll(() => document.querySelector('[data-testid="ten"]')).not.toBeNull();

    await userEvent.click(document.querySelector('[data-testid="ten"]')!);
    await userEvent.click(part('sheet-apply'));

    expect(onValueChange.mock.calls[0]![0]).toEqual(
      and({
        field: 'amount',
        filter: { conditions: [{ operator: 'equals', value: 10 }], join: 'and', kind: 'number' },
      }),
    );
    await expect.poll(() => values()[0]).toBe('$10');
  });

  it('names the rows it will show on its primary action while the bar is given count', async () => {
    const { rerender } = render(<FilterBar count={12} fields={FIELDS} presentation="sheet" />);
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();

    expect(part('sheet-show').textContent).toBe('Show 12 results');

    rerender(<FilterBar count={12} fields={FIELDS} loading presentation="sheet" />);

    expect(part('sheet-show').textContent).toBe('Show results');
  });

  it('keeps every label whole at 320 px, cuts a long value with an ellipsis and scrolls nothing sideways', async () => {
    await page.viewport(320, 700);
    const long = and({ field: 'tag', filter: setFilter(['t1', 't2', 't3']) });
    render(<FilterBar defaultValue={long} fields={LONG} presentation="sheet" />);
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(2);
    await settle();

    for (const row of rows()) {
      const label = row.querySelector<HTMLElement>('[data-part="sheet-label"]')!;
      const value = row.querySelector<HTMLElement>('[data-part="sheet-value"]')!;

      expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
      expect(getComputedStyle(value).textOverflow).toBe('ellipsis');
      expect(row.getBoundingClientRect().height).toBeCloseTo(56, 1);
    }
    expect(
      rows()[1]!.querySelector<HTMLElement>('[data-part="sheet-value"]')!.scrollWidth,
    ).toBeGreaterThan(
      rows()[1]!.querySelector<HTMLElement>('[data-part="sheet-value"]')!.clientWidth,
    );
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  });
});

const FIELDS: FilterBarField[] = [
  {
    key: 'account',
    kind: 'set',
    label: 'Account',
    multiple: false,
    options: [
      { context: 'Bank', group: 'a', label: 'Checking', value: 'c' },
      { group: 'a', label: 'Savings', value: 's' },
      { group: 'b', label: 'Visa', searchText: 'card', value: 'v' },
    ],
  },
  {
    key: 'tag',
    kind: 'set',
    label: 'Tag',
    options: [
      { label: 'One', value: 't1' },
      { label: 'Two', value: 't2' },
    ],
  },
  { key: 'amount', kind: 'number', label: 'Amount' },
];

const LONG: FilterBarField[] = [
  { key: 'account', kind: 'set', label: 'Account or category', options: [] },
  {
    key: 'tag',
    kind: 'set',
    label: 'Tag',
    options: [
      { label: 'A tag with a long name', value: 't1' },
      { label: 'Another tag with a long name', value: 't2' },
      { label: 'A third tag', value: 't3' },
    ],
  },
];

interface StatusBarProps {
  status: NonNullable<FilterBarField['status']>;
  onRetry: () => void;
}

function StatusBar({ onRetry, status }: StatusBarProps) {
  const fields = FIELDS.map((field, index) =>
    index === 0 ? { ...field, onRetry, status } : field,
  );

  return <FilterBar fields={fields} presentation="sheet" />;
}

async function openList(index: number): Promise<void> {
  await userEvent.click(summary());
  await expect.poll(() => rows().length).toBeGreaterThan(index);
  await settle();
  await userEvent.click(rows()[index]!);
  await expect.poll(() => list()).not.toBeNull();
  await settle();
}

function summary(): HTMLElement {
  return document.querySelector<HTMLElement>('[data-part="summary"]')!;
}

function part(name: string): HTMLElement {
  return document.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
}

function rows(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('button[data-part="sheet-row"]')];
}

function values(): string[] {
  return [...document.querySelectorAll('[data-part="sheet-value"]')].map(
    (value) => value.textContent,
  );
}

function list(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-part="sheet-list"]');
}

function options(): HTMLElement[] {
  return [...(list()?.querySelectorAll<HTMLElement>('[data-part="sheet-option"]') ?? [])];
}

function and(...rules: FilterGroup['rules']): FilterGroup {
  return { join: 'and', rules };
}

/** Waits for the sheets to stand still: a press on a sheet still rising takes hold of the sheet. */
async function settle(): Promise<void> {
  for (let index = 0; index < 2; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
