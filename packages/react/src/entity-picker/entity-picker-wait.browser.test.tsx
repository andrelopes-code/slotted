import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import { EntityPicker } from './entity-picker';
import type { Entity, EntitySource } from './entity-picker.types';

const MANY: readonly Entity[] = Array.from({ length: 400 }, (_, index) => ({
  id: `c${String(index + 1)}`,
  label: `Customer ${String(index + 1).padStart(3, '0')}`,
  description: `ACC-${String(10000 + index)}`,
}));

/**
 * An entity picker in a sheet drew seven rows of 400 until a drag, emptied
 * its list on each keystroke with nothing to say a search was on its way, and
 * said a failure in one grey line.
 */
describe('an entity picker waiting in a sheet', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('draws a long list to the foot of the screen as the sheet rises', async () => {
    render(<Customers items={MANY} />);
    await open();
    const drawn = [...list().querySelectorAll<HTMLElement>('[role="option"]')];

    expect(drawn.length).toBeGreaterThan(7);
    expect(drawn.at(-1)!.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(window.innerHeight);
  });

  it('keeps the last answer while the next query travels, the field ringing', async () => {
    const { answer, source } = heldSource();
    render(<Customers source={source} />);
    await open();
    answer(MANY.slice(0, 5));
    await vi.waitFor(() => expect(labels()).toHaveLength(5));

    search('Customer 00');
    await new Promise((resolve) => setTimeout(resolve, 150));

    /* The query is still waiting out the typing pause: the last answer stays. */
    expect(labels()).toHaveLength(5);

    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(labels()).toHaveLength(5);
    expect(list().getAttribute('aria-busy')).toBe('true');
    expect(list().querySelector('[data-part="placeholder"]')).toBeNull();
    expect(ring()).not.toBeNull();

    answer(MANY.slice(0, 2));
    await vi.waitFor(() => expect(labels()).toHaveLength(2));
    await new Promise((resolve) => setTimeout(resolve, 450));

    expect(ring()).toBeNull();
  });

  it('draws the first answer as rows, saying the wait to a screen reader only', async () => {
    const { source } = heldSource();
    render(<Customers source={source} />);
    await open();
    await new Promise((resolve) => setTimeout(resolve, 450));
    const status = list().querySelector<HTMLElement>('[data-part="status"]')!;

    expect(list().querySelectorAll('[data-part="placeholder"] > *')).toHaveLength(3);
    expect(status.textContent).toBe('Loading…');
    expect(status.getBoundingClientRect().height).toBeLessThanOrEqual(1);
  });

  it('says a failure as a state of its own, the action centered under it', async () => {
    const { fail, source } = heldSource();
    render(<Customers source={source} />);
    await open();
    fail();
    await vi.waitFor(() => expect(list().querySelector('[data-part="error"]')).not.toBeNull());
    const middle = center(list());
    const parts = ['error-mark', 'error-title', 'error-hint'].map((part) =>
      list().querySelector<HTMLElement>(`[data-part="${part}"]`)!,
    );
    const retry = list().querySelector<HTMLElement>('[data-retry]')!;

    expect(parts.map((part) => part.textContent)).toEqual([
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

/*
 * The last answer stays on screen while the next query waits, and the arrows
 * and Enter acted on it: typing "Ride" and pressing ArrowDown, Enter at once
 * chose "Food", the first row of the answer to the empty query.
 */
describe('the keys pressed while a query waits', () => {
  const CATEGORIES: readonly Entity[] = [
    { id: 'food', label: 'Food', avatar: null },
    { id: 'ride', label: 'Ride-hailing', avatar: null },
  ];

  beforeEach(async () => {
    await page.viewport(1024, 800);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('choose from the answer to the text in the field, from a local list', async () => {
    const onValueChange = vi.fn();
    render(<EntityPicker aria-label="Category" items={CATEGORIES} onValueChange={onValueChange} />);

    await userEvent.click(control());
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
    await userEvent.keyboard('Ride{ArrowDown}{Enter}');

    await vi.waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]![0]).toBe('ride');
  });

  it('wait for a remote answer, then move and choose in it', async () => {
    const onValueChange = vi.fn();
    const { answer, source } = heldSource();
    render(
      <EntityPicker
        aria-label="Category"
        onValueChange={onValueChange}
        searchDelay={0}
        source={source}
      />,
    );
    await userEvent.click(control());
    answer(CATEGORIES);
    await vi.waitFor(() => expect(labels()).toHaveLength(2));

    await userEvent.keyboard('Ride{ArrowDown}{ArrowDown}{Enter}');
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(labels().map((label) => label.textContent)).toEqual(['Food', 'Ride-hailing']);

    answer([CATEGORIES[1]!, { id: 'rides', label: 'Rides abroad', avatar: null }]);

    await vi.waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(onValueChange.mock.calls[0]![0]).toBe('rides');
  });

  it('wait in the search field of a sheet too', async () => {
    await page.viewport(393, 852);
    const onValueChange = vi.fn();
    const { answer, source } = heldSource();
    render(
      <EntityPicker
        aria-label="Category"
        onValueChange={onValueChange}
        presentation="auto"
        searchDelay={0}
        source={source}
      />,
    );
    await open();
    answer(CATEGORIES);
    await vi.waitFor(() => expect(labels()).toHaveLength(2));
    layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!.focus();

    await userEvent.keyboard('Ride{ArrowDown}{Enter}');
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(onValueChange).not.toHaveBeenCalled();

    answer([CATEGORIES[1]!]);

    await vi.waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(onValueChange.mock.calls[0]![0]).toBe('ride');
  });

  it('wait for the text typed in the same task as the keys', async () => {
    const onValueChange = vi.fn();
    const { answer, source } = heldSource();
    render(
      <EntityPicker
        aria-label="Category"
        onValueChange={onValueChange}
        searchDelay={0}
        source={source}
      />,
    );
    await userEvent.click(control());
    answer(CATEGORIES);
    await vi.waitFor(() => expect(labels()).toHaveLength(2));

    typeThenPress(control(), 'Ride', ['ArrowDown', 'Enter']);
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(onValueChange).not.toHaveBeenCalled();

    answer([CATEGORIES[1]!]);

    await vi.waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(onValueChange.mock.calls[0]![0]).toBe('ride');
  });
});

/*
 * An answer with section headings drew each option inside its section's
 * group, and one without drew them straight in the listbox. Between the two,
 * every option took a new parent and was drawn again: a press on an option of
 * the kept answer landed on a node the next answer removed, and no value was
 * chosen.
 */
describe('an option shown in the kept answer and in the next one', () => {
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
  const MANY: readonly Entity[] = [
    BANK,
    ...Array.from({ length: 150 }, (_, index) => ({
      id: `m${String(index)}`,
      label: `Bank ${String(index + 1).padStart(3, '0')}`,
      group: 'Mine',
      avatar: null,
    })),
  ];

  beforeEach(async () => {
    await page.viewport(1024, 800);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it.each([
    ['with headings', 'without', GROUPED, [BANK]],
    ['without headings', 'with', [BANK], GROUPED],
    ['drawn by a window', 'drawn whole', MANY, [BANK, MANY[1]!]],
  ] as const)(
    'stays the same element from an answer %s to one %s, and a press on it chooses it',
    async (_from, _to, kept, next) => {
      const onValueChange = vi.fn();
      const { answer, source } = heldSource();
      render(
        <EntityPicker
          aria-label="Institution"
          onValueChange={onValueChange}
          searchDelay={0}
          source={source}
        />,
      );
      await userEvent.click(control());
      answer(kept);
      await vi.waitFor(() => expect(option('Banco do Brasil')).not.toBeNull());

      await userEvent.keyboard('Banco do Bra');
      const pressed = option('Banco do Brasil')!;
      answer(next);
      await vi.waitFor(() => expect(labels()).toHaveLength(next.length));

      expect(pressed.isConnected).toBe(true);

      await userEvent.click(pressed);

      expect(onValueChange).toHaveBeenCalledTimes(1);
      expect(onValueChange.mock.calls[0]![0]).toBe('bb');
    },
  );
});

interface CustomersProps {
  readonly items?: readonly Entity[];
  readonly source?: EntitySource;
}

function Customers({ items, source }: CustomersProps) {
  return (
    <Field>
      <FieldLabel>Customer</FieldLabel>
      <EntityPicker
        presentation="auto"
        searchDelay={source === undefined ? 0 : 300}
        {...(items === undefined ? {} : { items })}
        {...(source === undefined ? {} : { source })}
      />
    </Field>
  );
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
    (node) => node.querySelector('[data-part="label"]')?.textContent === name,
  ) ?? null;
const ring = () => layer()!.querySelector('[data-part="search-icon"] [data-ui="spinner"]');
const center = (element: HTMLElement) => {
  const box = element.getBoundingClientRect();
  return box.left + box.width / 2;
};

/** Text and keys in one task, with no render between them. */
function typeThenPress(field: HTMLInputElement, text: string, keys: readonly string[]) {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  set.call(field, text);
  field.dispatchEvent(new Event('input', { bubbles: true }));
  for (const key of keys) {
    field.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key }));
  }
}

function search(query: string) {
  const field = layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  set.call(field, query);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

/** A finger on the control, as a phone opens it. */
async function open() {
  const box = control().getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const point = {
    x: (frame?.left ?? 0) + box.left + Math.min(20, box.width / 2),
    y: (frame?.top ?? 0) + box.top + box.height / 2,
  };
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
  for (let index = 0; index < 3; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
