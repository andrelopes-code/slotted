import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { setFilter } from '@slotted/core/filter';
import type { FilterDescriptor, FilterGroup } from '@slotted/core/filter';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SlFilterBar, SlFilterBarSheetEditor } from './filter-bar';
import type { FilterBarApply, FilterBarField, FilterBarPresentation } from './filter-bar.constants';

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

const written: { value: FilterGroup | null; reason: string }[] = [];

@Component({
  imports: [SlFilterBar, SlFilterBarSheetEditor],
  template: `
    <div
      slFilterBar
      [fields]="fields()"
      [presentation]="presentation()"
      [apply]="apply()"
      [count]="count()"
      [loading]="loading()"
      [defaultValue]="initial()"
      [defaultQuery]="query()"
      [messages]="messages"
      (valueChangeRequest)="record($event.value, $event.reason)"
    >
      <ng-template slFilterBarSheetEditor="price" let-set="set">
        <button type="button" data-testid="ten" (click)="set(ten)">Ten</button>
      </ng-template>
    </div>
  `,
})
class Harness {
  readonly fields = signal<FilterBarField[]>(FIELDS);
  readonly presentation = signal<FilterBarPresentation>('sheet');
  readonly apply = signal<FilterBarApply>('live');
  readonly count = signal<number | undefined>(undefined);
  readonly loading = signal(false);
  readonly initial = signal<FilterGroup | null>(null);
  readonly query = signal('');
  readonly messages = { groupLabels: { a: 'Daily' } };
  readonly ten: FilterDescriptor = {
    conditions: [{ operator: 'equals', value: 10 }],
    join: 'and',
    kind: 'number',
  };

  record(value: FilterGroup | null, reason: string) {
    written.push({ reason, value });
  }
}

afterEach(async () => {
  written.length = 0;
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  vi.restoreAllMocks();
  await page.viewport(412, 915);
});

/** The twin of `filter-bar-sheet-behaviour.browser.test.tsx` in `@slotted/react`. */
describe('the sheet presentation', () => {
  it('closes only the drawer on top on Escape, and gives focus back to what opened each', async () => {
    mount();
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
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('draws placeholders while a list loads, its failure with Try again, and a miss with Clear search', async () => {
    const onRetry = vi.fn();
    const harness = mount();
    const status = (value: NonNullable<FilterBarField['status']>) =>
      harness.fields.set(
        FIELDS.map((field, index) => (index === 0 ? { ...field, onRetry, status: value } : field)),
      );
    status('loading');
    await openList(0);

    expect(list()!.querySelectorAll('[data-part="sheet-placeholder"]')).toHaveLength(7);
    expect(options()).toHaveLength(0);

    status('error');
    await expect.poll(() => list()!.querySelector('[data-part="sheet-notice"]')).not.toBeNull();
    const failure = list()!.querySelector('[data-part="sheet-notice"]')!;

    expect(failure.textContent).toContain('Account could not be loaded');
    await userEvent.click(failure.querySelector('button')!);
    expect(onRetry).toHaveBeenCalledOnce();

    status('ready');
    await expect.poll(() => options().length).toBeGreaterThan(0);
    await userEvent.fill(list()!.querySelector('input')!, 'zzz');
    await expect.poll(() => list()!.querySelector('[data-part="sheet-notice"]')).not.toBeNull();
    const miss = list()!.querySelector('[data-part="sheet-notice"]')!;

    expect(miss.textContent).toContain('Nothing matches “zzz”');
    await userEvent.click(miss.querySelector('button')!);
    await expect.poll(() => list()!.querySelector('input')!.value).toBe('');
    expect(options().length).toBeGreaterThan(0);
  });

  it('lists options under their group headings, with the all option first and chosen while empty', async () => {
    mount();
    await openList(0);

    const headings = [...list()!.querySelectorAll('[data-part="sheet-group"]')].map((heading) =>
      heading.textContent.trim(),
    );

    expect(headings).toEqual(['Daily', 'b']);
    expect(options()[0]!.textContent).toContain('All');
    expect(options()[0]!.getAttribute('aria-checked')).toBe('true');
    expect(options()[1]!.textContent).toContain('Checking');
    expect(
      options()[1]!.querySelector('[data-part="sheet-option-context"]')!.textContent.trim(),
    ).toBe('Bank');
  });

  it('edits a draft under apply="manual", which the primary action applies and any other close drops', async () => {
    const harness = mount();
    harness.apply.set('manual');
    await openList(0);

    await userEvent.click(options()[1]!);
    await expect.poll(() => list()).toBeNull();

    expect(written).toHaveLength(0);
    await expect.poll(() => values()[0]).toBe('Checking');

    await userEvent.keyboard('{Escape}');
    await expect.poll(() => rows()).toHaveLength(0);
    await openList(0);
    await userEvent.click(options()[1]!);
    await expect.poll(() => list()).toBeNull();
    await userEvent.click(part('sheet-show'));

    expect(written).toHaveLength(1);
    expect(written[0]!.reason).toBe('submit');
  });

  it('clears every field it shows from its header, and keeps a hidden field and the query', async () => {
    const note: FilterDescriptor = {
      conditions: [{ operator: 'contains', value: 'x' }],
      join: 'and',
      kind: 'text',
    };
    const hidden: FilterBarField = {
      key: 'note',
      kind: 'text',
      label: 'Note',
      sheet: { hidden: true },
    };
    mount((each) => {
      each.fields.set([...FIELDS, hidden]);
      each.initial.set(
        and({ field: 'account', filter: setFilter(['c']) }, { field: 'note', filter: note }),
      );
      each.query.set('paid');
    });
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();

    await userEvent.click(part('sheet-clear'));

    expect(written).toHaveLength(1);
    expect(written[0]!.value).toEqual(and({ field: 'note', filter: note }));
    await expect.poll(() => document.querySelector('[data-part="sheet-clear"]')).toBeNull();
    expect(document.querySelector<HTMLInputElement>('[data-part="search"] input')!.value).toBe(
      'paid',
    );
  });

  it('shows a tree it cannot write as read-only rows, with the builder one press away', async () => {
    mount((each) => {
      each.presentation.set('auto');
      each.initial.set({
        join: 'or',
        rules: [
          { field: 'account', filter: setFilter(['c']) },
          { field: 'tag', filter: setFilter(['t1']) },
        ],
      });
    });
    await page.viewport(393, 852);
    await userEvent.click(summary());
    await expect.poll(() => document.querySelectorAll('[data-part="sheet-row"]')).toHaveLength(3);

    expect(document.querySelector('[data-part="sheet-locked"]')).not.toBeNull();
    expect(document.querySelectorAll('button[data-part="sheet-row"]')).toHaveLength(0);

    await userEvent.click(part('sheet-more'));

    await expect.poll(() => document.querySelector('[data-part="builder"]')).not.toBeNull();
  });

  it('offers the builder from the footer of an automatic sheet on a fine pointer, and not on a touch screen', async () => {
    await page.viewport(393, 852);
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
    const fixture = TestBed.createComponent(Harness);
    fixture.componentInstance.presentation.set('auto');
    fixture.autoDetectChanges();
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();

    expect(document.querySelector('[data-part="sheet-more"]')).toBeNull();

    fixture.destroy();
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
    /* The headless browser has no pointer to emulate as fine: the one query answers yes. */
    const real = window.matchMedia.bind(window);
    vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
      query === '(pointer: fine)' ? real('all') : real(query),
    );
    mount((each) => each.presentation.set('auto'));
    await userEvent.click(summary());
    await expect.poll(() => document.querySelector('[data-part="sheet-more"]')).not.toBeNull();
    await userEvent.click(part('sheet-more'));

    await expect.poll(() => document.querySelector('[data-part="builder"]')).not.toBeNull();
    expect(rows()).toHaveLength(0);
  });

  it('draws a field’s slFilterBarSheetEditor in its screen and applies the rule it writes', async () => {
    const price: FilterBarField = {
      key: 'price',
      kind: 'number',
      label: 'Price',
      sheet: { format: (value) => `$${String(value)}`, operator: 'equals' },
    };
    mount((each) => each.fields.set([price]));
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(1);
    await settle();
    await userEvent.click(rows()[0]!);
    await expect.poll(() => document.querySelector('[data-testid="ten"]')).not.toBeNull();

    await userEvent.click(document.querySelector('[data-testid="ten"]')!);
    await userEvent.click(part('sheet-apply'));

    expect(written[0]!.value).toEqual(
      and({
        field: 'price',
        filter: { conditions: [{ operator: 'equals', value: 10 }], join: 'and', kind: 'number' },
      }),
    );
  });

  it('names the rows it will show on its primary action while the bar is given count', async () => {
    const harness = mount((each) => each.count.set(12));
    await userEvent.click(summary());
    await expect.poll(() => rows()).toHaveLength(3);
    await settle();

    expect(part('sheet-show').textContent.trim()).toBe('Show 12 results');

    harness.loading.set(true);

    await expect.poll(() => part('sheet-show').textContent.trim()).toBe('Show results');
  });

  it('keeps every label whole at 320 px, cuts a long value with an ellipsis and scrolls nothing sideways', async () => {
    await page.viewport(320, 700);
    mount((each) => {
      each.fields.set(LONG);
      each.initial.set(and({ field: 'tag', filter: setFilter(['t1', 't2', 't3']) }));
    });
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
    const long = rows()[1]!.querySelector<HTMLElement>('[data-part="sheet-value"]')!;

    expect(long.scrollWidth).toBeGreaterThan(long.clientWidth);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  });
});

function mount(configure?: (harness: Harness) => void): Harness {
  const fixture = TestBed.createComponent(Harness);
  configure?.(fixture.componentInstance);
  fixture.autoDetectChanges();

  return fixture.componentInstance;
}

async function openList(index: number): Promise<void> {
  await userEvent.click(summary());
  await expect.poll(() => rows().length).toBeGreaterThan(index);
  await settle();
  await rested();
  await userEvent.click(rows()[index]!);
  await expect.poll(() => list()).not.toBeNull();
  await settle();
  await rested();
}

/** Every sheet on the page has risen to its rest: a press lands on a box that stands still. */
async function rested(): Promise<void> {
  await vi.waitFor(() => {
    const sheets = [...document.querySelectorAll('[data-presentation="sheet"][data-sheet]')];

    expect(sheets.length).toBeGreaterThan(0);
    expect(sheets.every((sheet) => sheet.hasAttribute('data-sheet-ready'))).toBe(true);
    expect(sheets.some((sheet) => sheet.hasAttribute('data-sheet-moving'))).toBe(false);
  });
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
  return [...document.querySelectorAll('[data-part="sheet-value"]')].map((value) =>
    value.textContent.trim(),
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
