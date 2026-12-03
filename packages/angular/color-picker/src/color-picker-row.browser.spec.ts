import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { SlColorPicker } from './color-picker';

@Component({
  imports: [SlColorPicker],
  template: `<div slColorPicker [defaultValue]="value()"></div>`,
})
class Panel {
  readonly value = input.required<string>();
}

afterEach(() => {
  TestBed.resetTestingModule();
});

/** The twin of the row tests in `color-picker.browser.test.tsx` of `@slotted/react`. */
describe('the row of a color picker', () => {
  it.each(['rgb(22 163 74 / 60%)', 'oklch(62.7% 0.17 149.2 / 60%)'])(
    'gives the text %s a line of its own, whole',
    async (value) => {
      const fixture = TestBed.createComponent(Panel);
      fixture.componentRef.setInput('value', value);
      fixture.detectChanges();
      await fixture.whenStable();
      const row = document.querySelector<HTMLElement>('[data-part-row]')!;
      const field = row.querySelector<HTMLInputElement>('[data-part-input]')!;
      const swatch = row.querySelector('[data-part-swatch]')!.getBoundingClientRect();
      const eyedropper = row.querySelector('[data-part-eyedropper]');
      const end = (eyedropper ?? row.querySelector('[data-part-format]')!).getBoundingClientRect();

      expect(field.scrollWidth).toBeLessThanOrEqual(field.clientWidth);
      expect(Math.round(field.getBoundingClientRect().top)).toBeGreaterThan(
        Math.round(swatch.bottom),
      );
      expect(Math.round(end.top)).toBe(Math.round(swatch.top));
      expect(Math.round(end.right)).toBe(Math.round(row.getBoundingClientRect().right));
    },
  );
});
