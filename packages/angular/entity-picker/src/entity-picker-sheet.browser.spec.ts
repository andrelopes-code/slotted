import { Component, signal } from '@angular/core';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlEntityPicker } from './entity-picker';
import type { EntityPickerValue } from './entity-picker-defaults';

const PEOPLE = Array.from({ length: 40 }, (_, index) => ({
  id: `p${String(index + 1)}`,
  label: `Person ${String(index + 1)}`,
}));

@Component({
  imports: [SlField, SlFieldLabel, SlEntityPicker],
  template: `
    <div slField>
      <label slFieldLabel>Owner</label>
      <sl-entity-picker searchDelay="0" [items]="people" [(value)]="value" />
    </div>
  `,
})
class Owner {
  readonly people = PEOPLE;
  readonly value = signal<EntityPickerValue>(null);
}

@Component({
  imports: [SlField, SlFieldLabel, SlEntityPicker],
  template: `
    <div slField>
      <label slFieldLabel>Owner</label>
      <sl-entity-picker
        selectionMode="multiple"
        searchDelay="0"
        [items]="people"
        [(value)]="value"
      />
    </div>
  `,
})
class Owners {
  readonly people = PEOPLE;
  readonly value = signal<EntityPickerValue>([]);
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

/** The twin of `entity-picker-sheet.browser.test.tsx` in `@slotted/react`. */
describe('the list of an entity picker on a phone', () => {
  it('is a modal sheet headed by the label and a search field, the list holding focus', async () => {
    await open(Owner);
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const heading = document.getElementById(panel.getAttribute('aria-labelledby')!)!;
    const search = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent?.trim()).toBe('Owner');
    expect(search.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).toBe(panel.querySelector('[role="listbox"]'));
    expect(Math.round(panel.getBoundingClientRect().top)).toBe(64);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(393);
    expect(panel.querySelector('[data-part="footer"]')).toBeNull();
  });

  it('closes on a choice of a single picker, the field showing the name', async () => {
    const fixture = await open(Owner);

    await userEvent.click(option('Person 3'));
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);

    expect(fixture.componentInstance.value()).toBe('p3');
    expect(control().value).toBe('Person 3');
    expect(document.activeElement).not.toBe(control());
  });

  it('keeps the sheet of a multiple picker open, and Done leaves it with the set', async () => {
    const fixture = await open(Owners);
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;

    await userEvent.click(option('Person 1'));
    await userEvent.click(option('Person 3'));

    expect(layer()!.hasAttribute('data-open')).toBe(true);
    expect(fixture.componentInstance.value()).toEqual(['p1', 'p3']);

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;

    expect(done.textContent?.trim()).toBe('Done');
    expect(done.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(Math.round(done.closest('[data-part="footer"]')!.getBoundingClientRect().bottom)).toBe(
      852,
    );

    await tap(done);
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);
  });

  it('searches from its own field, with the sheet standing where it stood', async () => {
    const fixture = await open(Owner);
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const search = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;
    const top = panel.getBoundingClientRect().top;

    await tap(search);

    expect(document.activeElement).toBe(search);

    await userEvent.keyboard('Person 12');
    await expect.poll(() => panel.querySelectorAll('[role="option"]').length).toBe(1);

    expect(Math.abs(panel.getBoundingClientRect().top - top)).toBeLessThanOrEqual(1);

    await userEvent.keyboard('{ArrowDown}{Enter}');

    expect(fixture.componentInstance.value()).toBe('p12');
  });

  it('gives focus back to the field after Escape, with the chosen name', async () => {
    const fixture = TestBed.createComponent(Owner);
    fixture.componentInstance.value.set('p2');
    await open(Owner, fixture);
    const search = layer()!.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(search.value).toBe('');

    await tap(search);
    await userEvent.keyboard('Pers');
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);

    expect(document.activeElement).toBe(control());
    expect(control().value).toBe('Person 2');
  });
});

const control = () => document.querySelector<HTMLInputElement>('[data-part="input"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="entity-picker"][data-part="positioner"]');
const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.querySelector('[data-part="label"]')?.textContent?.trim() === name,
  )!;

/** A finger on the control, as a phone opens it. */
async function open<T>(type: Type<T>, given?: ComponentFixture<T>) {
  const fixture = given ?? TestBed.createComponent(type);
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
