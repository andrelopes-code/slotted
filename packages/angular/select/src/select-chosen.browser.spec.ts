import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { cdp, page } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SlSelect } from './select';
import { SlSelectItem } from './select-items';

const WAREHOUSES = [
  'Lisbon',
  'Porto',
  'Madrid',
  'Valencia',
  'Lyon',
  'Hamburg',
  'Rotterdam',
  'Antwerp',
  'Milan',
  'Gdansk',
];

@Component({
  imports: [SlSelect, SlSelectItem],
  template: `
    <sl-select aria-label="Warehouses" multiple presentation="auto" placeholder="All warehouses">
      @for (name of names; track name) {
        <sl-select-item [value]="name">{{ name }}</sl-select-item>
      }
    </sl-select>
  `,
})
class Warehouses {
  readonly names = WAREHOUSES;
}

/** A real touch at the center of an element, carried through the frame's offset and scale. */
async function touch(element: Element) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + rect.width / 2) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

/** The twin of `select-chosen.browser.test.tsx` in `@slotted/react`. */
describe('the chosen band of a multiple select on a phone', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('keeps every option in place while five values are chosen', async () => {
    await page.viewport(393, 852);
    TestBed.createComponent(Warehouses).detectChanges();
    await touch(document.querySelector('[data-part="trigger"]')!);
    await vi.waitFor(() => expect(option('Gdansk')).toBeDefined());
    for (let index = 0; index < 5; index += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
    const tops: number[] = [];

    for (const name of WAREHOUSES.slice(0, 5)) {
      tops.push(option('Gdansk').getBoundingClientRect().top);
      await touch(option(name));
      await vi.waitFor(() => expect(option(name).getAttribute('aria-selected')).toBe('true'));
    }
    tops.push(option('Gdansk').getBoundingClientRect().top);

    expect(new Set(tops).size).toBe(1);
  });
});
