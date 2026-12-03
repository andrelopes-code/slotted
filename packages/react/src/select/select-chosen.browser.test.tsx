import { render } from '@testing-library/react';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { press } from '../test/press';
import { Select } from './select';
import { SelectItem } from './select-items';
import { SelectContent, SelectTrigger, SelectValue } from './select-parts';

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

function Warehouses() {
  return (
    <Select aria-label="Warehouses" multiple presentation="auto">
      <SelectTrigger>
        <SelectValue placeholder="All warehouses" />
      </SelectTrigger>
      <SelectContent>
        {WAREHOUSES.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

/*
 * The band of chosen values at the top of a multiple select's list appeared
 * at the first choice and wrapped as values were added, so on a phone the
 * options moved under the finger between two presses.
 */
describe('the chosen band of a multiple select on a phone', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('keeps every option in place while five values are chosen', async () => {
    await page.viewport(393, 852);
    render(<Warehouses />);
    await press(document.querySelector('[data-part="trigger"]')!, 'touch');
    await vi.waitFor(() => expect(option('Gdansk')).toBeDefined());
    for (let index = 0; index < 5; index += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
    const tops: number[] = [];

    for (const name of WAREHOUSES.slice(0, 5)) {
      tops.push(option('Gdansk').getBoundingClientRect().top);
      await press(option(name), 'touch');
      await vi.waitFor(() => expect(option(name).getAttribute('aria-selected')).toBe('true'));
    }
    tops.push(option('Gdansk').getBoundingClientRect().top);

    expect(new Set(tops).size).toBe(1);
  });

  it('fades the edge that has more chips, and neither while they fit', async () => {
    await page.viewport(393, 852);
    render(<Warehouses />);
    await press(document.querySelector('[data-part="trigger"]')!, 'touch');
    await vi.waitFor(() => expect(option('Gdansk')).toBeDefined());
    /* A press while the sheet still rises is a hand moving the sheet, not a choice. */
    for (let index = 0; index < 5; index += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
    const band = document.querySelector<HTMLElement>('[data-part="chosen"]')!;
    const fade = (side: '::before' | '::after') => getComputedStyle(band, side).content;
    const tops = () => [...band.children].map((chip) => chip.getBoundingClientRect().left);

    await press(option('Lisbon'), 'touch');
    await vi.waitFor(() => expect(band.textContent).toContain('Lisbon'));

    expect(band.hasAttribute('data-scrollable')).toBe(false);
    expect(fade('::after')).toBe('none');

    for (const name of WAREHOUSES.slice(1)) {
      await press(option(name), 'touch');
    }
    await vi.waitFor(() => expect(band.dataset['scrollable']).toBe('end'));

    expect(fade('::before')).toBe('none');
    expect(fade('::after')).not.toBe('none');

    /* A chip that is still arriving stands off its place: the positions are read at rest. */
    await Promise.allSettled(
      band.getAnimations({ subtree: true }).map((animation) => animation.finished),
    );
    const before = tops();
    band.scrollLeft = band.scrollWidth;
    await vi.waitFor(() => expect(band.dataset['scrollable']).toBe('start'));

    expect(fade('::before')).not.toBe('none');
    expect(fade('::after')).toBe('none');

    /* The gradients stand over the chips and move none of them. */
    band.scrollLeft = 0;
    await vi.waitFor(() => expect(band.dataset['scrollable']).toBe('end'));

    expect(tops()).toEqual(before);
  });
});
