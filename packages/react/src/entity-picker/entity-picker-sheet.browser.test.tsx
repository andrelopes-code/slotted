import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import { EntityPicker } from './entity-picker';
import type { EntityPickerPresentation } from './entity-picker.types';

/**
 * An entity picker on a phone opened an anchored list under its field, beside
 * a select and a multi-select of the same form that rose as sheets. It is the
 * same sheet: the label and a search field head it, the list is one scroll
 * with it, and a multiple picker ends in Done.
 */
describe('the list of an entity picker on a phone', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('is a modal sheet named by the label, the list holding focus', async () => {
    render(<Owners />);

    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const heading = document.getElementById(panel.getAttribute('aria-labelledby')!)!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent).toBe('Owner');
    expect(field.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).toBe(panel.querySelector('[role="listbox"]'));
    expect(control().closest('[inert]')).not.toBeNull();
    expect(Math.round(panel.getBoundingClientRect().top)).toBe(64);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(393);
    expect(panel.querySelector('[data-part="footer"]')).toBeNull();
  });

  /* The tap's click lands on the backdrop that rose under the finger, and read as a press
     outside although the sheet was not open when the finger went down. */
  it('stays open after the tap on the field that opened it on focus', async () => {
    await page.viewport(390, 800);
    render(
      <EntityPicker
        aria-label="Category"
        items={[
          { id: 'food', label: 'Food' },
          { id: 'ride', label: 'Ride-hailing' },
        ]}
        openOn="focus"
        presentation="auto"
      />,
    );

    await tap(control());
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
    await new Promise((resolve) => setTimeout(resolve, 500));

    expect(layer()?.hasAttribute('data-open')).toBe(true);
    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(control().getAttribute('aria-expanded')).toBe('true');
  });

  /* A keyboard that resizes the viewport (`interactive-widget=resizes-content`) resized the
     layer at once, and the panel stood at the old scroll in the new height for two frames. */
  it('keeps the panel in place through each frame of a viewport the keyboard resizes', async () => {
    await page.viewport(390, 800);
    render(<Owners />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!.focus();
    await settle();

    for (const height of [470, 800]) {
      const tops: number[] = [];
      let recording = true;
      const record = () => {
        tops.push(panel.getBoundingClientRect().top);
        if (recording) requestAnimationFrame(record);
      };
      requestAnimationFrame(record);

      await page.viewport(390, height);
      await new Promise((resolve) => setTimeout(resolve, 600));
      recording = false;
      await settle();
      const rest = panel.getBoundingClientRect().top;

      expect(Math.round(rest)).toBe(64);
      expect(tops.length).toBeGreaterThan(10);
      for (const top of tops) expect(Math.abs(top - rest), String(height)).toBeLessThanOrEqual(1);
    }
  });

  it('closes on a choice of a single picker, the field showing the name', async () => {
    const onValueChange = vi.fn();
    render(<Owners onValueChange={onValueChange} />);
    await open();

    await userEvent.click(option('Person 3'));
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(onValueChange).toHaveBeenLastCalledWith('p3', expect.anything());
    expect(control().value).toBe('Person 3');
    expect(document.activeElement).not.toBe(control());
  });

  it('keeps the sheet of a multiple picker open, and Done leaves it with the set', async () => {
    const onValueChange = vi.fn();
    render(<Owners multiple onValueChange={onValueChange} />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;

    await userEvent.click(option('Person 1'));
    await userEvent.click(option('Person 3'));

    expect(layer()!.hasAttribute('data-open')).toBe(true);
    expect(onValueChange).toHaveBeenLastCalledWith(['p1', 'p3'], expect.anything());

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;
    const foot = done.closest('[data-part="footer"]')!.getBoundingClientRect();

    expect(done.textContent).toBe('Done');
    expect(done.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(Math.round(foot.bottom)).toBe(852);

    await tap(done);
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));
  });

  it('searches from its own field, with the sheet standing where it stood', async () => {
    const onValueChange = vi.fn();
    render(<Owners onValueChange={onValueChange} />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
    const top = panel.getBoundingClientRect().top;

    await tap(field);

    expect(document.activeElement).toBe(field);

    await userEvent.keyboard('Person 12');
    await vi.waitFor(() => expect(panel.querySelectorAll('[role="option"]')).toHaveLength(1));
    await settle();

    expect(Math.abs(panel.getBoundingClientRect().top - top)).toBeLessThanOrEqual(1);
    expect(Math.round(panel.getBoundingClientRect().bottom)).toBe(852);

    await userEvent.keyboard('{ArrowDown}{Enter}');

    expect(onValueChange).toHaveBeenLastCalledWith('p12', expect.anything());
  });

  it('gives focus back to the field after Escape, with the chosen name', async () => {
    render(<Owners defaultValue="p2" />);
    await open();
    const field = layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(field.value).toBe('');

    await tap(field);
    await userEvent.keyboard('Pers');
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(document.activeElement).toBe(control());
    expect(control().value).toBe('Person 2');
  });

  it('draws only the rows in sight of a long list, as the sheet scrolls away from the highlight', async () => {
    render(<Owners count={400} />);
    await open();
    const sheet = layer()!;
    const drawn = () => sheet.querySelectorAll('[role="option"]').length;

    await userEvent.hover(option('Person 2'));
    await vi.waitFor(() => expect(option('Person 2').hasAttribute('data-current')).toBe(true));

    expect(drawn()).toBeLessThan(60);

    sheet.scrollTop = 4000;
    await settle();
    const top = sheet.scrollTop;
    const header = sheet.querySelector('[data-part="header"]')!.getBoundingClientRect();
    const under = document.elementFromPoint(100, header.bottom + 20)?.closest('[role="option"]');
    const index = Number(/Person (\d+)/.exec(under?.textContent ?? '')?.[1] ?? 0);

    expect(top).toBeGreaterThan(3000);
    expect(index).toBeGreaterThan(50);
    expect(drawn()).toBeLessThan(60);
  });

  it('passes a stuck group label under the header as its group scrolls out', async () => {
    const items = [
      ...['Rent', 'Power', 'Water'].map((label) => ({ id: label, label, group: 'Home' })),
      ...Array.from({ length: 40 }, (_, index) => ({
        id: `t${String(index + 1)}`,
        label: `Trip ${String(index + 1)}`,
        group: 'Travel',
      })),
    ];
    render(
      <Field>
        <FieldLabel>Category</FieldLabel>
        <EntityPicker items={items} searchDelay={0} />
      </Field>,
    );
    await open();
    const sheet = layer()!;
    const header = sheet.querySelector('[data-part="header"]')!;
    const label = [...sheet.querySelectorAll<HTMLElement>('[data-part="group-label"]')].find(
      (candidate) => candidate.textContent === 'Home',
    )!;
    const group = label.parentElement!;

    /* The sheet up to the top of the screen first: the content scrolls under the header there. */
    sheet.scrollTop += sheet.querySelector('[data-sheet-panel]')!.getBoundingClientRect().top;
    await settle();
    sheet.scrollTop +=
      group.getBoundingClientRect().bottom - (header.getBoundingClientRect().bottom + 10);
    await settle();
    const box = label.getBoundingClientRect();
    const head = header.getBoundingClientRect();
    const under = document.elementFromPoint(box.left + box.width / 2, box.top + 5);

    /* The scroll lands on a whole pixel, the group's end on a fraction. */
    const end = group.getBoundingClientRect().bottom - head.bottom;

    expect(end).toBeGreaterThan(8);
    expect(end).toBeLessThan(12);
    expect(box.top).toBeLessThan(head.bottom);
    expect(header.contains(under)).toBe(true);
  });

  it.each([
    ['presentation="popover" on a phone', 'popover', 393],
    ['no presentation on a wide screen', undefined, 1024],
  ] as const)('is the anchored list with %s', async (_, presentation, width) => {
    await page.viewport(width, 852);
    render(<Owners presentation={presentation} />);

    await userEvent.click(control());
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));

    expect(layer()!.dataset['presentation']).toBe('popover');
    expect(layer()!.querySelector('[data-part="backdrop"], [data-sheet-panel]')).toBeNull();
  });
});

interface OwnersProps {
  count?: number;
  defaultValue?: string;
  multiple?: boolean;
  onValueChange?: (value: unknown, details: unknown) => void;
  presentation?: EntityPickerPresentation | undefined;
}

function Owners({
  count = 40,
  defaultValue,
  multiple = false,
  onValueChange,
  presentation,
}: OwnersProps) {
  const items = Array.from({ length: count }, (_, index) => ({
    id: `p${String(index + 1)}`,
    label: `Person ${String(index + 1)}`,
  }));
  const shared = {
    items,
    searchDelay: 0,
    ...(presentation === undefined ? {} : { presentation }),
  };

  return (
    <Field>
      <FieldLabel>Owner</FieldLabel>
      {multiple ? (
        <EntityPicker
          {...shared}
          onValueChange={(value, details) => onValueChange?.(value, details)}
          selectionMode="multiple"
        />
      ) : (
        <EntityPicker
          {...shared}
          {...(defaultValue === undefined ? {} : { defaultValue })}
          onValueChange={(value, details) => onValueChange?.(value, details)}
        />
      )}
    </Field>
  );
}

const control = () => document.querySelector<HTMLInputElement>('[data-part="input"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="entity-picker"][data-part="positioner"]');
const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) =>
      candidate.textContent?.includes(name) === true &&
      candidate.querySelector('[data-part="label"]')?.textContent === name,
  )!;

/** A finger on the control, as a phone opens it. */
async function open() {
  await tap(control());
  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  await settle();
}

async function settle() {
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  /* A stuck label's shade runs on the scroll's timeline and never finishes: the clock's only. */
  await Promise.allSettled(
    document
      .getAnimations()
      .filter((animation) => animation.timeline === document.timeline)
      .map((animation) => animation.finished),
  );
}

async function tap(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const point = {
    x: (frame?.left ?? 0) + box.left + Math.min(20, box.width / 2),
    y: (frame?.top ?? 0) + box.top + box.height / 2,
  };
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
