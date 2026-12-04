import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import type { Entity, EntitySource } from '@slotted/core/entity-picker';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlEntityPicker } from './entity-picker';

const MANY: readonly Entity[] = Array.from({ length: 400 }, (_, index) => ({
  id: `c${String(index + 1)}`,
  label: `Customer ${String(index + 1).padStart(3, '0')}`,
  description: `ACC-${String(10000 + index)}`,
}));

@Component({
  imports: [SlField, SlFieldLabel, SlEntityPicker],
  template: `
    <div slField>
      <label slFieldLabel>Customer</label>
      @if (source(); as held) {
        <sl-entity-picker presentation="auto" searchDelay="300" [source]="held" />
      } @else {
        <sl-entity-picker presentation="auto" searchDelay="0" [items]="items" />
      }
    </div>
  `,
})
class Customers {
  readonly items = MANY;
  readonly source = signal<EntitySource | null>(null);
}

beforeEach(async () => {
  await page.viewport(393, 852);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of `entity-picker-wait.browser.test.tsx` in `@slotted/react`. */
describe('an entity picker waiting in a sheet', () => {
  it('draws a long list to the foot of the screen as the sheet rises', async () => {
    await open();
    const drawn = [...list().querySelectorAll<HTMLElement>('[role="option"]')];

    expect(drawn.length).toBeGreaterThan(7);
    expect(drawn.at(-1)!.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(window.innerHeight);
  });

  it('keeps the last answer while the next query travels, the field ringing', async () => {
    const held = heldSource();
    await open(held.source);
    held.answer(MANY.slice(0, 5));
    await expect.poll(() => labels().length).toBe(5);

    search('Customer 00');
    await new Promise((resolve) => setTimeout(resolve, 150));

    /* The query is still waiting out the typing pause: the last answer stays. */
    expect(labels()).toHaveLength(5);

    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(labels()).toHaveLength(5);
    expect(list().getAttribute('aria-busy')).toBe('true');
    expect(list().querySelector('[data-part="placeholder"]')).toBeNull();
    expect(ring()).not.toBeNull();

    held.answer(MANY.slice(0, 2));
    await expect.poll(() => labels().length).toBe(2);
    await new Promise((resolve) => setTimeout(resolve, 450));

    expect(ring()).toBeNull();
  });

  it('draws the first answer as rows, saying the wait to a screen reader only', async () => {
    await open(heldSource().source);
    await new Promise((resolve) => setTimeout(resolve, 450));
    const status = list().querySelector<HTMLElement>('[data-part="status"]')!;

    expect(list().querySelectorAll('[data-part="placeholder"] > *')).toHaveLength(3);
    expect(status.textContent?.trim()).toBe('Loading…');
    expect(status.getBoundingClientRect().height).toBeLessThanOrEqual(1);
  });

  it('says a failure as a state of its own, the action centered under it', async () => {
    const held = heldSource();
    await open(held.source);
    held.fail();
    await expect.poll(() => list().querySelector('[data-part="error"]')).not.toBeNull();
    const middle = center(list());
    const parts = ['error-mark', 'error-title', 'error-hint'].map((part) =>
      list().querySelector<HTMLElement>(`[data-part="${part}"]`)!,
    );
    const retry = list().querySelector<HTMLElement>('[data-retry]')!;

    expect(parts.map((part) => part.textContent?.trim())).toEqual([
      '',
      'Couldn’t load results',
      'Check the connection, then try again.',
    ]);
    for (const part of [...parts, retry]) {
      expect(Math.abs(center(part) - middle)).toBeLessThanOrEqual(1);
    }
    expect(retry.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(retry.getBoundingClientRect().width).toBeLessThan(list().clientWidth / 2);
    expect(list().querySelector('[data-part="placeholder"]')).toBeNull();
  });
});

const CATEGORIES: readonly Entity[] = [
  { id: 'food', label: 'Food', avatar: null },
  { id: 'ride', label: 'Ride-hailing', avatar: null },
];

@Component({
  imports: [SlEntityPicker],
  template: `
    @if (source(); as held) {
      <sl-entity-picker
        aria-label="Category"
        presentation="auto"
        searchDelay="0"
        [source]="held"
        (valueChangeRequest)="chosen.push($event.value)"
      />
    } @else {
      <sl-entity-picker
        aria-label="Category"
        [items]="items"
        (valueChangeRequest)="chosen.push($event.value)"
      />
    }
  `,
})
class Categories {
  readonly items = CATEGORIES;
  readonly source = signal<EntitySource | null>(null);
  readonly chosen: unknown[] = [];
}

/** The twin of the same describe in `entity-picker-wait.browser.test.tsx`. */
describe('the keys pressed while a query waits', () => {
  beforeEach(async () => {
    await page.viewport(1024, 800);
  });

  it('choose from the answer to the text in the field, from a local list', async () => {
    const fixture = TestBed.createComponent(Categories);
    fixture.detectChanges();
    await fixture.whenStable();

    await userEvent.click(control());
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
    await userEvent.keyboard('Ride{ArrowDown}{Enter}');

    await expect.poll(() => fixture.componentInstance.chosen.length).toBe(1);
    expect(fixture.componentInstance.chosen).toEqual(['ride']);
  });

  it('wait for a remote answer, then move and choose in it', async () => {
    const held = heldSource();
    const fixture = TestBed.createComponent(Categories);
    fixture.componentInstance.source.set(held.source);
    fixture.detectChanges();
    await fixture.whenStable();
    await userEvent.click(control());
    held.answer(CATEGORIES);
    await expect.poll(() => labels().length).toBe(2);

    await userEvent.keyboard('Ride{ArrowDown}{ArrowDown}{Enter}');
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(fixture.componentInstance.chosen).toEqual([]);
    expect(labels().map((label) => label.textContent?.trim())).toEqual(['Food', 'Ride-hailing']);

    held.answer([CATEGORIES[1]!, { id: 'rides', label: 'Rides abroad', avatar: null }]);

    await expect.poll(() => fixture.componentInstance.chosen.length).toBe(1);
    expect(fixture.componentInstance.chosen).toEqual(['rides']);
  });

  it('wait in the search field of a sheet too', async () => {
    await page.viewport(393, 852);
    const held = heldSource();
    const fixture = TestBed.createComponent(Categories);
    fixture.componentInstance.source.set(held.source);
    fixture.detectChanges();
    await fixture.whenStable();
    await tap(control());
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
    held.answer(CATEGORIES);
    await expect.poll(() => labels().length).toBe(2);
    layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!.focus();

    await userEvent.keyboard('Ride{ArrowDown}{Enter}');
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(fixture.componentInstance.chosen).toEqual([]);

    held.answer([CATEGORIES[1]!]);

    await expect.poll(() => fixture.componentInstance.chosen.length).toBe(1);
    expect(fixture.componentInstance.chosen).toEqual(['ride']);
  });

  /* The search hears the text in an effect, after the keys of the task that typed it. */
  it('wait for the text typed in the same task as the keys', async () => {
    const held = heldSource();
    const fixture = TestBed.createComponent(Categories);
    fixture.componentInstance.source.set(held.source);
    fixture.detectChanges();
    await fixture.whenStable();
    await userEvent.click(control());
    held.answer(CATEGORIES);
    await expect.poll(() => labels().length).toBe(2);

    typeThenPress(control(), 'Ride', ['ArrowDown', 'Enter']);
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(fixture.componentInstance.chosen).toEqual([]);

    held.answer([CATEGORIES[1]!]);

    await expect.poll(() => fixture.componentInstance.chosen.length).toBe(1);
    expect(fixture.componentInstance.chosen).toEqual(['ride']);
  });
});

const BANK: Entity = { id: 'bb', label: 'Banco do Brasil', group: 'Mine', avatar: null };
const GROUPED: readonly Entity[] = [
  BANK,
  ...Array.from({ length: 20 }, (_, index) => ({
    id: `k${String(index)}`,
    label: `Bank ${String(index + 1).padStart(2, '0')}`,
    group: 'Catalogue',
    avatar: null,
  })),
];
const BANKS: readonly Entity[] = [
  BANK,
  ...Array.from({ length: 150 }, (_, index) => ({
    id: `m${String(index)}`,
    label: `Bank ${String(index + 1).padStart(3, '0')}`,
    group: 'Mine',
    avatar: null,
  })),
];

/** The twin of the same describe in `entity-picker-wait.browser.test.tsx`. */
describe('an option shown in the kept answer and in the next one', () => {
  beforeEach(async () => {
    await page.viewport(1024, 800);
  });

  it.each([
    ['with headings', 'without', GROUPED, [BANK]],
    ['without headings', 'with', [BANK], GROUPED],
    ['drawn by a window', 'drawn whole', BANKS, [BANK, BANKS[1]!]],
  ] as const)(
    'stays the same element from an answer %s to one %s, and a press on it chooses it',
    async (_from, _to, kept, next) => {
      const held = heldSource();
      const fixture = TestBed.createComponent(Categories);
      fixture.componentInstance.source.set(held.source);
      fixture.detectChanges();
      await fixture.whenStable();
      await userEvent.click(control());
      held.answer(kept);
      await expect.poll(() => option('Banco do Brasil')).not.toBeNull();

      await userEvent.keyboard('Banco do Bra');
      const pressed = option('Banco do Brasil')!;
      held.answer(next);
      await expect.poll(() => labels().length).toBe(next.length);

      expect(pressed.isConnected).toBe(true);

      await userEvent.click(pressed);

      await expect.poll(() => fixture.componentInstance.chosen.length).toBe(1);
      expect(fixture.componentInstance.chosen).toEqual(['bb']);
    },
  );
});

/** Text and keys in one task, with no change detection between them. */
function typeThenPress(field: HTMLInputElement, text: string, keys: readonly string[]) {
  field.value = text;
  field.dispatchEvent(new Event('input', { bubbles: true }));
  for (const key of keys) {
    field.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key }));
  }
}

/** A source that answers when the test says so: each search waits for the next answer. */
function heldSource() {
  let settle: ((items: readonly Entity[]) => void) | null = null;
  let refuse: (() => void) | null = null;
  const source: EntitySource = {
    search: () =>
      new Promise((resolve, reject) => {
        settle = (items) => resolve({ items: [...items], total: items.length });
        refuse = () => reject(new Error('The directory did not answer'));
      }),
  };

  return {
    answer: (items: readonly Entity[]) => settle?.(items),
    fail: () => refuse?.(),
    source,
  };
}

const control = () => document.querySelector<HTMLInputElement>('[data-part="input"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="entity-picker"][data-part="positioner"]');
const list = () => layer()!.querySelector<HTMLElement>('[role="listbox"]')!;
const labels = () => [...list().querySelectorAll('[role="option"] [data-part="label"]')];
const option = (name: string) =>
  [...list().querySelectorAll<HTMLElement>('[role="option"]')].find(
    (node) => node.querySelector('[data-part="label"]')?.textContent?.trim() === name,
  ) ?? null;
const ring = () => layer()!.querySelector('[data-part="search-icon"] [data-ui="spinner"]');
const center = (element: HTMLElement) => {
  const box = element.getBoundingClientRect();
  return box.left + box.width / 2;
};

function search(query: string) {
  const field = layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
  field.value = query;
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

/** A finger on the control, as a phone opens it. */
async function open(source?: EntitySource) {
  const fixture = TestBed.createComponent(Customers);
  if (source !== undefined) fixture.componentInstance.source.set(source);
  fixture.detectChanges();
  await fixture.whenStable();

  await tap(control());
  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
  for (let index = 0; index < 3; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }

  return fixture;
}

async function tap(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + Math.min(20, rect.width / 2)) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
