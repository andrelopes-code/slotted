import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import { Select } from './select';
import { SelectDefaultsProvider } from './select-defaults';
import { SelectGroup, SelectItem } from './select-items';
import { SelectContent, SelectTrigger, SelectValue } from './select-parts';
import type { SelectPresentation } from './select.types';

interface GroupByProps {
  onValueChange?: (value: unknown) => void;
  presentation?: SelectPresentation | undefined;
  search?: boolean;
}

function GroupBy({ onValueChange, presentation, search = false }: GroupByProps) {
  return (
    <Field>
      <FieldLabel>Group by</FieldLabel>
      <Select
        onValueChange={(value) => onValueChange?.(value)}
        {...(presentation === undefined ? {} : { presentation })}
        search={search}
      >
        <SelectTrigger>
          <SelectValue placeholder="None" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="day">Day</SelectItem>
          <SelectItem value="week">Week</SelectItem>
          <SelectItem value="month">Month</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  );
}

const trigger = () => document.querySelector<HTMLElement>('[data-part="trigger"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="select"][data-part="positioner"]');

async function open() {
  await userEvent.click(trigger());
  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}

/**
 * A select opened by a finger stood with its first option highlighted, as if
 * the finger had chosen it.
 */
describe('a select opened by a touch', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('highlights no option, and the arrows start from the top', async () => {
    await page.viewport(390, 844);
    render(<GroupBy presentation="auto" />);
    const box = trigger().getBoundingClientRect();

    await touch('touchStart', box.left + 20, box.top + box.height / 2);
    await touch('touchEnd', box.left + 20, box.top + box.height / 2);
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(layer()!.querySelector('[data-current]')).toBeNull();

    await userEvent.keyboard('{ArrowDown}');

    expect(layer()!.querySelector('[data-current]')?.textContent).toBe('Day');
  });

  it('lands on the first option after a click of the mouse, as a native select does', async () => {
    render(<GroupBy presentation="popover" />);

    await open();

    expect(layer()!.querySelector('[data-current]')?.textContent).toBe('Day');
  });
});

/**
 * A select on a phone opened a listbox narrower than a thumb's reach of the
 * screen, anchored to its trigger, beside a date field that rose as a sheet.
 */
describe('the listbox of a select on a phone', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('is a modal sheet named by the label under presentation="auto"', async () => {
    await page.viewport(390, 844);
    const onValueChange = vi.fn();
    render(<GroupBy onValueChange={onValueChange} presentation="auto" />);

    await open();
    const dialog = layer()!.querySelector<HTMLElement>('[role="dialog"]')!;
    const heading = document.getElementById(dialog.getAttribute('aria-labelledby')!)!;
    const choices = [...dialog.querySelectorAll<HTMLElement>('[role="option"]')];
    const box = dialog.getBoundingClientRect();

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent).toBe('Group by');
    expect(choices.map((option) => option.textContent)).toEqual(['Day', 'Week', 'Month']);
    expect(dialog.querySelector('[role="listbox"]')!.contains(document.activeElement)).toBe(true);
    expect(trigger().closest('[inert]')).not.toBeNull();
    expect(Math.round(box.bottom)).toBe(844);
    expect(Math.round(box.width)).toBe(390);
    for (const option of choices) {
      expect(option.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    }

    await userEvent.click(choices[1]!);
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(onValueChange).toHaveBeenLastCalledWith('week');
    expect(trigger().textContent).toContain('Week');
    expect(document.activeElement).toBe(trigger());
  });

  it('closes on a press on the scrim, with focus on the trigger', async () => {
    await page.viewport(390, 844);
    render(<GroupBy presentation="auto" />);

    await open();
    const scrim = layer()!.querySelector<HTMLElement>(':scope > [data-part="backdrop"]')!;
    await userEvent.click(scrim, { position: { x: 195, y: 20 } });
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(document.activeElement).toBe(trigger());
    expect(document.querySelector('[inert]')).toBeNull();
  });

  it('moves the highlight and takes it with the keys, while the list holds focus', async () => {
    await page.viewport(390, 844);
    const onValueChange = vi.fn();
    render(<GroupBy onValueChange={onValueChange} presentation="auto" />);

    await open();
    const list = layer()!.querySelector<HTMLElement>('[role="listbox"]')!;
    /* The press opened onto the first option; two steps down is the third. */
    expect(list.getAttribute('aria-activedescendant')).toBe(
      list.querySelector('[role="option"]')!.id,
    );
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await vi.waitFor(() => expect(onValueChange).toHaveBeenCalled());

    expect(onValueChange).toHaveBeenLastCalledWith('month');
    expect(document.activeElement).toBe(trigger());
  });

  it('is a sheet for every select under the provider', async () => {
    await page.viewport(390, 844);
    render(
      <SelectDefaultsProvider presentation="auto">
        <GroupBy />
      </SelectDefaultsProvider>,
    );

    await open();

    expect(layer()!.dataset['presentation']).toBe('sheet');
  });

  it('stays anchored with no presentation on a phone: popover is the default', async () => {
    await page.viewport(390, 844);
    render(<GroupBy />);

    await open();

    expect(layer()!.dataset['presentation']).toBe('popover');
  });

  it.each([
    ['presentation="auto" on a wide screen', 'auto', false, 1024],
    ['presentation="popover" on a phone', 'popover', false, 390],
    ['presentation="popover" with a search field on a phone', 'popover', true, 390],
    ['no presentation on a wide screen', undefined, false, 1024],
  ] as const)('is the anchored listbox with %s', async (_, presentation, search, width) => {
    await page.viewport(width, 844);
    render(<GroupBy presentation={presentation} search={search} />);

    await open();

    expect(layer()!.dataset['presentation']).toBe('popover');
    expect(layer()!.querySelector('[data-part="backdrop"], [aria-modal]')).toBeNull();
    expect(document.querySelector('[inert]')).toBeNull();
  });
});

const DOCKS = Array.from(
  { length: 80 },
  (_, index) => `Dock ${String(index + 1).padStart(2, '0')}`,
);

/**
 * The panel and its list are one scroll, the drawer's and the dialog's: a list
 * that scrolled on its own kept a touch that began on it, and the sheet came
 * down only to a second touch.
 */
describe('a long list in the sheet of a select', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('goes on down with the touch that scrolled the list back to its top', async () => {
    await page.viewport(393, 852);
    render(<Docks />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const x = panel.getBoundingClientRect().left + panel.offsetWidth / 2;

    await touch('touchStart', x, 620);
    for (let step = 1; step <= 10; step += 1) await touch('touchMove', x, 620 - step * 30);
    await touch('touchEnd', x, 320);
    await expect.poll(() => layer()!.hasAttribute('data-sheet-content')).toBe(true);
    const header = panel.querySelector<HTMLElement>('[data-part="header"]')!;

    expect(Math.round(header.getBoundingClientRect().top)).toBe(0);

    await touch('touchStart', x, 300);
    for (let step = 1; step <= 12; step += 1) await touch('touchMove', x, 300 + step * 40);

    expect(panel.getBoundingClientRect().top).toBeGreaterThan(150);

    await touch('touchEnd', x, 780);
  });
});

/**
 * A select with a search field, or with more than one choice, is the same
 * sheet: the field heads it under the label, and Done ends a multiple one.
 */
describe('the sheet of a select with search or many choices', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('stands at full height with the field in its header, the keyboard down', async () => {
    await page.viewport(393, 852);
    render(<Docks search />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
    const top = panel.getBoundingClientRect().top;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(Math.round(top)).toBe(64);
    expect(field.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).not.toBe(field);
    expect(panel.querySelector('[role="listbox"]')!.contains(document.activeElement)).toBe(true);
    expect(field.closest<HTMLElement>('[data-part="search"]')!.offsetHeight).toBeGreaterThanOrEqual(
      44,
    );

    const box = field.getBoundingClientRect();
    await touch('touchStart', box.left + 20, box.top + box.height / 2);
    await touch('touchEnd', box.left + 20, box.top + box.height / 2);

    expect(document.activeElement).toBe(field);

    await userEvent.keyboard('07');
    await vi.waitFor(() =>
      expect(panel.querySelectorAll('[role="option"]:not([hidden])')).toHaveLength(1),
    );
    await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));

    /* One row left, and the sheet stands where it stood, down to the foot of the screen. */
    expect(Math.abs(panel.getBoundingClientRect().top - top)).toBeLessThanOrEqual(1);
    expect(Math.round(panel.getBoundingClientRect().bottom)).toBe(852);

    /* The row keeps its own height: the room the sheet leaves under it stays empty. */
    const row = panel.querySelector<HTMLElement>('[role="option"]:not([hidden])')!;
    expect(row.getBoundingClientRect().height).toBeLessThanOrEqual(56);
  });

  it('keeps the sheet open while choosing, and Done leaves it with focus on the trigger', async () => {
    await page.viewport(393, 852);
    const onValueChange = vi.fn();
    render(<Docks multiple onValueChange={onValueChange} />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const options = panel.querySelectorAll<HTMLElement>('[role="option"]');

    await userEvent.click(options[0]!);
    await userEvent.click(options[2]!);

    expect(layer()?.hasAttribute('data-open')).toBe(true);
    expect(onValueChange).toHaveBeenLastCalledWith(['Dock 01', 'Dock 03']);

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;
    const bottom = done.closest('[data-part="footer"]')!.getBoundingClientRect().bottom;

    expect(done.textContent).toBe('Done');
    expect(done.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(Math.round(bottom)).toBe(852);

    await userEvent.click(done);
    await vi.waitFor(() => expect(layer()).toBeNull());

    expect(document.activeElement).toBe(trigger());
  });

  it('draws no footer for a single choice', async () => {
    await page.viewport(393, 852);
    render(<Docks />);
    await open();

    expect(layer()!.querySelector('[data-part="footer"]')).toBeNull();
  });

  it('sticks the label of a group under the header as the list scrolls', async () => {
    await page.viewport(393, 852);
    render(<Docks grouped />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const header = panel.querySelector<HTMLElement>('[data-part="header"]')!;

    layer()!.scrollTop = 1200;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const under = header.getBoundingClientRect().bottom;
    const stuck = [...panel.querySelectorAll<HTMLElement>('[data-part="group-label"]')].filter(
      (label) => Math.abs(label.getBoundingClientRect().top - under) <= 1,
    );

    expect(stuck).toHaveLength(1);
  });
});

interface DocksProps {
  grouped?: boolean;
  multiple?: boolean;
  onValueChange?: (value: unknown) => void;
  search?: boolean;
}

function Docks({ grouped = false, multiple = false, onValueChange, search = false }: DocksProps) {
  const rows = (docks: readonly string[]) =>
    docks.map((dock) => (
      <SelectItem key={dock} value={dock}>
        {dock}
      </SelectItem>
    ));

  return (
    <Field>
      <FieldLabel>Loading dock</FieldLabel>
      <Select
        multiple={multiple}
        onValueChange={(value) => onValueChange?.(value)}
        presentation="auto"
        search={search}
      >
        <SelectTrigger>
          <SelectValue placeholder="Choose a dock" />
        </SelectTrigger>
        <SelectContent>
          {grouped
            ? ['North', 'South'].map((side, index) => (
                <SelectGroup key={side} label={side}>
                  {rows(DOCKS.slice(index * 40, index * 40 + 40))}
                </SelectGroup>
              ))
            : rows(DOCKS)}
        </SelectContent>
      </Select>
    </Field>
  );
}

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) {
  const frame = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints:
      type === 'touchEnd' ? [] : [{ x: (frame?.left ?? 0) + x, y: (frame?.top ?? 0) + y }],
  });
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
