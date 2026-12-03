import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlMultiSelect } from './multi-select';
import { SlMultiSelectItem } from './multi-select-items';

const NAMES = Array.from({ length: 60 }, (_, index) => `Account ${String(index + 1)}`);

@Component({
  imports: [SlField, SlFieldLabel, SlMultiSelect, SlMultiSelectItem],
  template: `
    <div slField>
      <label slFieldLabel>Accounts</label>
      <sl-multi-select [(value)]="value">
        @for (name of names; track name) {
          <sl-multi-select-item [value]="name" [label]="name" />
        }
      </sl-multi-select>
    </div>
  `,
})
class Accounts {
  readonly names = NAMES;
  readonly value = signal<readonly string[]>([]);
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

/** The twin of `multi-select-sheet.browser.test.tsx` in `@slotted/react`. */
describe('the listbox of a multi-select on a phone', () => {
  it('is a modal sheet headed by the label and a search field, the list holding focus', async () => {
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const heading = document.getElementById(panel.getAttribute('aria-labelledby')!)!;
    const search = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent?.trim()).toBe('Accounts');
    expect(search.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).toBe(panel.querySelector('[role="listbox"]'));
    expect(Math.round(panel.getBoundingClientRect().top)).toBe(64);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(393);
  });

  it('keeps the sheet open through each choice, and Done leaves it with the set', async () => {
    const fixture = await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;

    await userEvent.click(option('Account 1'));
    await userEvent.click(option('Account 3'));

    expect(layer()!.hasAttribute('data-open')).toBe(true);
    expect(fixture.componentInstance.value()).toEqual(['Account 1', 'Account 3']);

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;

    expect(done.textContent?.trim()).toBe('Done');
    expect(done.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(Math.round(done.closest('[data-part="footer"]')!.getBoundingClientRect().bottom)).toBe(
      852,
    );

    await tap(done);
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);
  });

  it.each(['mouse', 'key'] as const)(
    'stays open with focus on its list when a %s opens it',
    async (by) => {
      const fixture = TestBed.createComponent(Accounts);
      fixture.detectChanges();
      await fixture.whenStable();

      if (by === 'mouse') await userEvent.click(control());
      else {
        control().focus();
        await userEvent.keyboard('{ArrowDown}');
      }
      await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
      for (let index = 0; index < 5; index += 1) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }

      expect(layer()!.hasAttribute('data-open')).toBe(true);
      expect(document.activeElement).toBe(layer()!.querySelector('[role="listbox"]'));
    },
  );

  it('starts the band of chosen values where the labels under it start', async () => {
    await open();
    const band = layer()!.querySelector<HTMLElement>('[data-part="chosen"]')!;
    const label = () =>
      Math.round(
        option('Account 1').querySelector('[data-part="label"]')!.getBoundingClientRect().left,
      );

    expect(Math.round(band.firstElementChild!.getBoundingClientRect().left)).toBe(label());

    await userEvent.click(option('Account 1'));
    await expect
      .poll(() =>
        Math.round(band.querySelector('[data-ui="tag"]')?.getBoundingClientRect().left ?? -1),
      )
      .toBe(label());
  });

  it('fades the end of the band of chosen values while more stand past it', async () => {
    await open();
    const band = layer()!.querySelector<HTMLElement>('[data-part="chosen"]')!;

    await userEvent.click(option('Account 1'));
    await new Promise((resolve) => requestAnimationFrame(resolve));

    expect(band.hasAttribute('data-scrollable')).toBe(false);

    for (let index = 2; index <= 8; index += 1) {
      await userEvent.click(option(`Account ${String(index)}`));
    }
    await expect.poll(() => band.dataset['scrollable']).toBe('end');

    expect(getComputedStyle(band, '::after').content).not.toBe('none');

    band.scrollLeft = band.scrollWidth;
    await expect.poll(() => band.dataset['scrollable']).toBe('start');
  });

  it('filters from its own field, with the sheet standing where it stood', async () => {
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const search = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
    const top = panel.getBoundingClientRect().top;

    await tap(search);

    expect(document.activeElement).toBe(search);

    await userEvent.keyboard('12');
    await expect.poll(() => panel.querySelectorAll('[role="option"]:not([hidden])').length).toBe(1);

    expect(control().value).toBe('12');
    expect(Math.abs(panel.getBoundingClientRect().top - top)).toBeLessThanOrEqual(1);
  });

  it('gives focus back to the field after Escape', async () => {
    await open();

    await userEvent.keyboard('{Escape}');
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);

    expect(document.activeElement).toBe(control());
  });
});

const control = () => document.querySelector<HTMLInputElement>('[data-part="input"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="multi-select"][data-part="positioner"]');
const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

/** A finger on the control, as a phone opens it. */
async function open() {
  const fixture = TestBed.createComponent(Accounts);
  fixture.detectChanges();
  await fixture.whenStable();

  await tap(control());
  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));

  return fixture;
}

/** A touch through the browser's input pipeline, carried through the frame's scale. */
async function tap(element: Element) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + Math.min(20, rect.width / 2)) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
