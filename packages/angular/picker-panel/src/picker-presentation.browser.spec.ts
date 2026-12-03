import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlDatePicker, provideDatePickerDefaults } from '@slotted/angular/date-picker';
import { SlDateRangePicker } from '@slotted/angular/date-range-picker';
import { SlDateTimePicker } from '@slotted/angular/datetime-picker';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

@Component({
  imports: [
    SlDatePicker,
    SlDateRangePicker,
    SlDateTimePicker,
    SlDateTimeRangePicker,
    SlTimePicker,
    SlTimeRangePicker,
  ],
  template: '',
})
class Host {}

const PICKERS: [string, string][] = [
  ['date', 'slDatePicker'],
  ['time', 'slTimePicker'],
  ['date-range', 'slDateRangePicker'],
  ['datetime', 'slDateTimePicker'],
  ['time-range', 'slTimeRangePicker'],
  ['datetime-range', 'slDateTimeRangePicker'],
];

beforeEach(async () => {
  await page.viewport(390, 844);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of the presentation tests in `picker-panel.browser.test.tsx` of `@slotted/react`. */
describe('the panel of a picker on a phone', () => {
  it.each(PICKERS)('%s is a bottom sheet by default', async (_, picker) => {
    await draw(`<div ${picker} defaultOpen></div>`);

    await expect.poll(() => layer()?.dataset['presentation']).toBe('sheet');
  });

  it.each(PICKERS)('%s stays anchored under presentation="popover"', async (_, picker) => {
    await draw(`<div ${picker} defaultOpen presentation="popover"></div>`);

    expect(layer()?.dataset['presentation']).toBe('popover');
    expect(document.querySelector('[data-part="content"][aria-modal]')).toBeNull();
    expect(document.querySelector('[data-part="grip"]')).toBeNull();
  });

  it('stays anchored for every picker under a provider that says popover', async () => {
    await draw(`<div slDatePicker defaultOpen></div>`, [
      provideDatePickerDefaults({ presentation: 'popover' }),
    ]);

    expect(layer()?.dataset['presentation']).toBe('popover');
  });
});

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="picker-panel"][data-part="positioner"]');

async function draw(template: string, providers: unknown[] = []) {
  TestBed.configureTestingModule({ providers: providers as never[] });
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  await expect.poll(() => layer()?.dataset['presentation'] ?? null).not.toBeNull();
  await new Promise((resolve) => requestAnimationFrame(resolve));
  fixture.detectChanges();

  return fixture;
}
