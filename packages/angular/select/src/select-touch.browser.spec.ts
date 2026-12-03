import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlSelect } from './select';
import { SlSelectItem } from './select-items';

@Component({
  imports: [SlField, SlFieldLabel, SlSelect, SlSelectItem],
  template: `
    <div slField>
      <label slFieldLabel>Group by</label>
      <sl-select presentation="auto" placeholder="None">
        <sl-select-item value="day">Day</sl-select-item>
        <sl-select-item value="week">Week</sl-select-item>
        <sl-select-item value="month">Month</sl-select-item>
      </sl-select>
    </div>
  `,
})
class GroupBy {}

beforeEach(async () => {
  await page.viewport(393, 852);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of "a select opened by a touch" in `select-sheet.browser.test.tsx` of `@slotted/react`. */
describe('a select opened by a touch', () => {
  it('highlights no option, and the arrows start from the top', async () => {
    const fixture = TestBed.createComponent(GroupBy);
    fixture.detectChanges();
    await fixture.whenStable();

    await tap(document.querySelector('[data-part="trigger"]')!);
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(layer()!.querySelector('[data-current]')).toBeNull();

    await userEvent.keyboard('{ArrowDown}');
    await expect
      .poll(() => layer()!.querySelector('[data-current]')?.textContent?.trim())
      .toBe('Day');
  });
});

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="select"][data-part="positioner"]');

/** A touch through the browser's input pipeline, carried through the frame's scale. */
async function tap(element: Element) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + Math.min(20, rect.width / 2)) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
