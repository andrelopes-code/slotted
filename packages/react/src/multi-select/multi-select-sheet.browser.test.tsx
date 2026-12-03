import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectGroup,
  MultiSelectItem,
} from './index';
import type { MultiSelectPresentation } from './multi-select.types';

/**
 * A multi-select on a phone opened an anchored list under its field, beside a
 * select of the same form that rose as a sheet. It is the same sheet: the
 * label and a search field head it, the list is one scroll with it, and Done
 * ends it.
 */
describe('the listbox of a multi-select on a phone', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('is a modal sheet named by the label, the list holding focus', async () => {
    render(<Accounts />);

    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const heading = document.getElementById(panel.getAttribute('aria-labelledby')!)!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent).toBe('Accounts');
    expect(field.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).toBe(panel.querySelector('[role="listbox"]'));
    expect(control().closest('[inert]')).not.toBeNull();
    expect(Math.round(panel.getBoundingClientRect().top)).toBe(64);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(393);
  });

  it('keeps the sheet open through each choice, and Done leaves it with the set', async () => {
    const onValueChange = vi.fn();
    render(<Accounts onValueChange={onValueChange} />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;

    await userEvent.click(option('Account 1'));
    await userEvent.click(option('Account 3'));

    expect(layer()!.hasAttribute('data-open')).toBe(true);
    expect(onValueChange).toHaveBeenLastCalledWith(['Account 1', 'Account 3']);

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;
    const foot = done.closest('[data-part="footer"]')!.getBoundingClientRect();

    expect(done.textContent).toBe('Done');
    expect(done.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(Math.round(foot.bottom)).toBe(852);

    await tap(done);
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(document.activeElement).not.toBe(control());
  });

  it('starts the band of chosen values where the labels under it start', async () => {
    render(<Accounts />);
    await open();
    const band = layer()!.querySelector<HTMLElement>('[data-part="chosen"]')!;
    const label = () =>
      Math.round(
        option('Account 1').querySelector('[data-part="label"]')!.getBoundingClientRect().left,
      );

    expect(Math.round(band.firstElementChild!.getBoundingClientRect().left)).toBe(label());

    await userEvent.click(option('Account 1'));

    expect(Math.round(band.querySelector('[data-ui="tag"]')!.getBoundingClientRect().left)).toBe(
      label(),
    );
  });

  it('fades the end of the band of chosen values while more stand past it', async () => {
    render(<Accounts />);
    await open();
    const band = layer()!.querySelector<HTMLElement>('[data-part="chosen"]')!;

    await userEvent.click(option('Account 1'));

    expect(band.hasAttribute('data-scrollable')).toBe(false);

    for (let index = 2; index <= 8; index += 1) {
      await userEvent.click(option(`Account ${String(index)}`));
    }
    await vi.waitFor(() => expect(band.dataset['scrollable']).toBe('end'));

    expect(getComputedStyle(band, '::after').content).not.toBe('none');
  });

  it('filters from its own field, with the sheet standing where it stood', async () => {
    render(<Accounts />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
    const top = panel.getBoundingClientRect().top;

    await tap(field);

    expect(document.activeElement).toBe(field);

    await userEvent.keyboard('12');
    await vi.waitFor(() =>
      expect(panel.querySelectorAll('[role="option"]:not([hidden])')).toHaveLength(1),
    );
    await settle();

    expect(control().value).toBe('12');
    expect(Math.abs(panel.getBoundingClientRect().top - top)).toBeLessThanOrEqual(1);
    expect(Math.round(panel.getBoundingClientRect().bottom)).toBe(852);

    await userEvent.keyboard('{ArrowDown}{Enter}');

    expect(control().closest('[data-part="root"]')!.textContent).toContain('Account 12');
    expect(field.value).toBe('');
  });

  it('gives focus back to the field after Escape', async () => {
    render(<Accounts />);
    await open();

    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(document.activeElement).toBe(control());
  });

  it.each(['mouse', 'key'] as const)(
    'stays open with focus on its list when a %s opens it',
    async (by) => {
      render(<Accounts />);

      if (by === 'mouse') await userEvent.click(control());
      else {
        control().focus();
        await userEvent.keyboard('{ArrowDown}');
      }
      await settle();

      expect(layer()?.hasAttribute('data-open')).toBe(true);
      expect(document.activeElement).toBe(layer()!.querySelector('[role="listbox"]'));
    },
  );

  it('sticks the band of chosen values and a group label under the header', async () => {
    render(<Accounts grouped />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const header = panel.querySelector<HTMLElement>('[data-part="header"]')!;
    const chosen = panel.querySelector<HTMLElement>('[data-part="chosen"]')!;

    layer()!.scrollTop = 1400;
    await settle();
    const under = header.getBoundingClientRect().bottom;
    const below = chosen.getBoundingClientRect().bottom;
    const stuck = [...panel.querySelectorAll<HTMLElement>('[data-part="group-label"]')].filter(
      (label) => Math.abs(label.getBoundingClientRect().top - below) <= 1,
    );

    expect(Math.abs(chosen.getBoundingClientRect().top - under)).toBeLessThanOrEqual(1);
    expect(stuck).toHaveLength(1);
  });

  it.each([
    ['presentation="popover" on a phone', 'popover', 393],
    ['no presentation on a wide screen', undefined, 1024],
  ] as const)('is the anchored list with %s', async (_, presentation, width) => {
    await page.viewport(width, 852);
    render(<Accounts presentation={presentation} />);

    await userEvent.click(control());
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));

    expect(layer()!.dataset['presentation']).toBe('popover');
    expect(layer()!.querySelector('[data-part="backdrop"], [data-sheet-panel]')).toBeNull();
  });
});

const NAMES = Array.from({ length: 60 }, (_, index) => `Account ${String(index + 1)}`);

interface AccountsProps {
  grouped?: boolean;
  onValueChange?: (value: readonly string[]) => void;
  presentation?: MultiSelectPresentation | undefined;
}

function Accounts({ grouped = false, onValueChange, presentation }: AccountsProps) {
  const rows = (names: readonly string[]) =>
    names.map((name) => (
      <MultiSelectItem key={name} value={name}>
        {name}
      </MultiSelectItem>
    ));

  return (
    <Field>
      <FieldLabel>Accounts</FieldLabel>
      <MultiSelect
        onValueChange={(value) => onValueChange?.(value)}
        {...(presentation === undefined ? {} : { presentation })}
      >
        <MultiSelectControl />
        <MultiSelectContent>
          {grouped
            ? ['Operating', 'Reserve'].map((group, index) => (
                <MultiSelectGroup key={group} label={group}>
                  {rows(NAMES.slice(index * 30, index * 30 + 30))}
                </MultiSelectGroup>
              ))
            : rows(NAMES)}
        </MultiSelectContent>
      </MultiSelect>
    </Field>
  );
}

const control = () => document.querySelector<HTMLInputElement>('[data-part="input"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="multi-select"][data-part="positioner"]');
const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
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
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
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
