import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { FilterGroup } from '@slotted/core/filter';
import { cdp, commands, page, userEvent } from 'vitest/browser';
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { SlFilterBar } from './filter-bar';
import type { FilterBarField, FilterBarOption } from './filter-bar.constants';

/**
 * The six faces of the acceptance line; `system-ui` is the platform's. The
 * files are read from this package's own dependencies, relative to the workspace root, where the builder puts its bundle
 */
const FACES = [
  ['Geist', 'geist/files/geist-latin-wght-normal.woff2'],
  ['Inter', 'inter/files/inter-latin-wght-normal.woff2'],
  ['Source Sans 3', 'source-sans-3/files/source-sans-3-latin-wght-normal.woff2'],
  ['Nunito', 'nunito/files/nunito-latin-wght-normal.woff2'],
  ['Geist Mono', 'geist-mono/files/geist-mono-latin-wght-normal.woff2'],
] as const;
const FONTS = [...FACES.map(([name]) => name), 'system-ui'];

const GROUPS = ['Accounts', 'Cards', 'Investments', 'Categories'];

/** Forty values of one field, ten under each of four headings. */
const ACCOUNTS: FilterBarOption[] = Array.from({ length: 40 }, (_, index) => ({
  group: GROUPS[Math.floor(index / 10)]!,
  label: `Account ${String(index + 1).padStart(2, '0')}`,
  value: `a${String(index + 1)}`,
}));

const TAGS: FilterBarOption[] = Array.from({ length: 8 }, (_, index) => ({
  label: `Tag ${String(index + 1)}`,
  value: `t${String(index + 1)}`,
}));

const FIELDS: FilterBarField[] = [
  { key: 'account', kind: 'set', label: 'Account', multiple: false, options: ACCOUNTS },
  { key: 'tag', kind: 'set', label: 'Tag', options: TAGS },
  { key: 'amount', kind: 'number', label: 'Amount' },
];

const CHOSEN: FilterGroup = {
  join: 'and',
  rules: [
    {
      field: 'account',
      filter: { conditions: [{ operator: 'anyOf', value: ['a12'] }], join: 'and', kind: 'set' },
    },
  ],
};

const written: (FilterGroup | null)[] = [];

@Component({
  imports: [SlFilterBar],
  template: `
    <div
      slFilterBar
      presentation="auto"
      [fields]="fields"
      [value]="value()"
      (valueChangeRequest)="record($event.value)"
    ></div>
  `,
})
class Harness {
  readonly fields = FIELDS;
  readonly value = signal<FilterGroup | null>(null);

  record(next: FilterGroup | null) {
    written.push(next);
    this.value.set(next);
  }
}

beforeAll(async () => {
  for (const [name, file] of FACES) {
    const data = await commands.readFile(
      `packages/angular/node_modules/@fontsource-variable/${file}`,
      {
        encoding: 'base64',
      },
    );
    const face = new FontFace(name, `url(data:font/woff2;base64,${data})`, { weight: '100 900' });
    document.fonts.add(await face.load());
  }
});

beforeEach(async () => {
  written.length = 0;
  await page.viewport(393, 852);
  /* A touch screen is what makes the pointer coarse: the media emulation of `pointer` changes nothing. */
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
  expect(matchMedia('(pointer: coarse)').matches).toBe(true);
});

afterEach(async () => {
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
  withFace(null);
});

/** The twin of `filter-bar-sheet-presentation.browser.test.tsx` in `@slotted/react`. */
describe('the sheet presentation of a compact bar on a coarse pointer', () => {
  it('1. draws no chip, reads Filters, and opens one row per field with the empty words', async () => {
    mount();
    const trigger = await summary();

    expect(document.querySelectorAll('[data-part="chip"]')).toHaveLength(0);
    expect(trigger.textContent.trim()).toBe('Filters');

    await openSheet();

    expect(values()).toEqual(['All', 'All', 'Any']);
  });

  it('2. opens the list with no focus in its search, and one touch writes, closes and names the row', async () => {
    mount();
    await openSheet();

    await userEvent.click(rows()[0]!);
    await expect.poll(() => list()).not.toBeNull();
    await settle();
    const search = list()!.querySelector('input')!;

    expect(document.activeElement).not.toBe(search);

    await userEvent.click(option('Account 12'));

    expect(written.at(-1)).toEqual(CHOSEN);
    await expect.poll(() => list()).toBeNull();
    await expect.poll(() => values()[0]).toBe('Account 12');
    expect((await summary()).textContent.trim()).toBe('Filters (1)');
  });

  it('3. keeps each option of a multi-value list at 48 px with five values chosen', async () => {
    mount();
    await openSheet();

    await userEvent.click(rows()[1]!);
    await expect.poll(() => list()).not.toBeNull();
    await settle();
    for (const label of ['Tag 1', 'Tag 2', 'Tag 3', 'Tag 4', 'Tag 5']) {
      await userEvent.click(option(label));
    }

    const chosen = options().filter((item) => item.getAttribute('aria-checked') === 'true');

    expect(list()).not.toBeNull();
    expect(chosen).toHaveLength(5);
    for (const item of options()) {
      expect(item.getBoundingClientRect().height).toBeCloseTo(48, 1);
    }
  });

  it('4. refuses To below From in the number range, and writes between on Apply', async () => {
    mount();
    await openSheet();

    await userEvent.click(rows()[2]!);
    await expect.poll(() => editor()).not.toBeNull();
    const [from, to] = [...editor()!.querySelectorAll('input')];
    const apply = editor()!
      .closest('[data-ui="drawer"]')!
      .querySelector<HTMLButtonElement>('[data-part="sheet-apply"]')!;

    await userEvent.fill(from!, '50');
    await userEvent.fill(to!, '10');
    await userEvent.tab();

    await expect.poll(() => to!.getAttribute('aria-invalid')).toBe('true');
    expect(apply.disabled).toBe(true);

    await userEvent.fill(to!, '100');
    await userEvent.tab();
    await userEvent.click(apply);

    expect(written).toHaveLength(1);
    expect(written[0]).toEqual({
      join: 'and',
      rules: [
        {
          field: 'amount',
          filter: {
            conditions: [{ end: 100, operator: 'between', value: 50 }],
            join: 'and',
            kind: 'number',
          },
        },
      ],
    });
    await expect.poll(() => editor()).toBeNull();
  });

  it.each(FONTS)('5. stands each row text on the chevron centre in %s', async (font) => {
    withFace(font);
    await document.fonts.ready;
    mount(CHOSEN);
    await openSheet();

    for (const row of rows()) {
      const mark = row.querySelector('[data-part="sheet-mark"] svg')!.getBoundingClientRect();
      const centre = (mark.top + mark.bottom) / 2;
      for (const text of row.querySelectorAll<HTMLElement>(
        '[data-part="sheet-label"], [data-part="sheet-value"]',
      )) {
        const offset = Math.abs(capCentre(text) - centre);

        expect(offset, `${text.textContent}: ${String(offset)}`).toBeLessThanOrEqual(0.5);
      }
    }
  });
});

function mount(initial: FilterGroup | null = null): void {
  const fixture = TestBed.createComponent(Harness);
  fixture.componentInstance.value.set(initial);
  fixture.autoDetectChanges();
}

/** Presses the trigger and waits for one row per field. */
async function openSheet(): Promise<void> {
  await userEvent.click(await summary());
  await expect.poll(() => rows()).toHaveLength(3);
  await settle();
}

async function summary(): Promise<HTMLElement> {
  await expect.poll(() => document.querySelector('[data-part="summary"]')).not.toBeNull();

  return document.querySelector<HTMLElement>('[data-part="summary"]')!;
}

function rows(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('[data-part="sheet-row"]')];
}

function values(): string[] {
  return rows().map((row) => row.querySelector('[data-part="sheet-value"]')!.textContent.trim());
}

function list(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-part="sheet-list"]');
}

function options(): HTMLElement[] {
  return [...list()!.querySelectorAll<HTMLElement>('[data-part="sheet-option"]')];
}

function option(label: string): HTMLElement {
  return options().find((item) => item.textContent.includes(label))!;
}

function editor(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-part="sheet-editor"]');
}

/** The middle of the capitals of a text: a probe one cap tall, standing on its baseline. */
function capCentre(text: HTMLElement): number {
  const probe = document.createElement('span');
  probe.style.cssText =
    'display:inline-block;inline-size:0;block-size:1cap;vertical-align:baseline';
  text.append(probe);
  const box = probe.getBoundingClientRect();
  probe.remove();

  return (box.top + box.bottom) / 2;
}

/** Sets every face token the families read, and the inherited face, on the document. */
function withFace(font: string | null): void {
  const root = document.documentElement.style;
  for (const property of [
    '--slotted-control-font-family',
    '--slotted-font-family-heading',
    '--slotted-font-family-sans',
    'font-family',
  ]) {
    if (font === null) root.removeProperty(property);
    else root.setProperty(property, font === 'system-ui' ? font : `'${font}'`);
  }
}

/** Waits for the sheets to stand still: a press on a sheet still rising takes hold of the sheet. */
async function settle(): Promise<void> {
  for (let index = 0; index < 2; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
