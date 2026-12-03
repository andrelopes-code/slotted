import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { page, userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from './field';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from './multi-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { press } from './test/press';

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

/* The fade's width: `--slotted-space-11`, 3rem. */
const FADE = 48;

const FAMILIES: readonly (readonly [string, () => ReactElement, string])[] = [
  ['a multiple select', () => <MultipleSelect />, '[data-ui="select"] [data-part="trigger"]'],
  ['a multi-select', () => <Warehouses />, '[data-part="input"]'],
];

/**
 * The band of chosen values lays the surface over the chips in a gradient at
 * each edge that has more. Each gradient stopped at the band's inset, 21 px
 * short of its edge with the chip drawn on past it, and was 20 px wide; its
 * margins moved the chips by the inset as the start gradient appeared and
 * shortened the scroll length while the end one stood.
 */
describe.each(FAMILIES)('the edge gradients of the chosen band of %s', (_, fixture, trigger) => {
  it('lay the ground over the chips up to the band edge, 48 px wide', async () => {
    const band = await chooseAll(fixture, trigger);

    await scrollTo(band, crossing(band, 'end'));
    const end = await ink(band, 'end');

    await scrollTo(band, crossing(band, 'start'));
    const start = await ink(band, 'start');

    expect(end).toBeLessThanOrEqual(8);
    expect(start).toBeLessThanOrEqual(8);
    expect(parseFloat(getComputedStyle(band, '::before').width)).toBe(FADE);
  });

  it('move no chip and keep the scroll length as each one appears', async () => {
    const band = await chooseAll(fixture, trigger);
    const states: { edges: string; first: number; length: number }[] = [];

    for (const left of [0, (band.scrollWidth - band.clientWidth) / 2, band.scrollWidth]) {
      await scrollTo(band, left);
      states.push({ edges: band.dataset['scrollable'] ?? '', ...extent(band) });
    }

    expect(states.map((state) => state.edges)).toEqual(['end', 'start end', 'start']);
    expect(new Set(states.map((state) => state.first)).size).toBe(1);
    expect(new Set(states.map((state) => state.length)).size).toBe(1);
  });
});

function MultipleSelect() {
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

function Warehouses() {
  return (
    <Field>
      <FieldLabel>Warehouses</FieldLabel>
      <MultiSelect>
        <MultiSelectControl />
        <MultiSelectContent>
          {WAREHOUSES.map((name) => (
            <MultiSelectItem key={name} value={name}>
              {name}
            </MultiSelectItem>
          ))}
        </MultiSelectContent>
      </MultiSelect>
    </Field>
  );
}

/** Opens the list, chooses every warehouse and answers the band, its chips at rest. */
async function chooseAll(fixture: () => ReactElement, trigger: string) {
  render(fixture());
  await press(document.querySelector(trigger)!, 'mouse');
  await vi.waitFor(() => expect(option('Lisbon')).toBeDefined());
  /* A press while the sheet still rises takes hold of the sheet, not of an option. */
  for (let index = 0; index < 2; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));

  for (const name of WAREHOUSES) {
    await userEvent.click(option(name));
  }

  const band = document.querySelector<HTMLElement>('[data-part="chosen"]')!;
  await vi.waitFor(() => expect(band.dataset['scrollable']).toBe('end'));
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));

  return band;
}

const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

/**
 * A scroll position that puts the middle of a chip on the band's edge: the
 * first chip on the start edge, the last on the end edge, so the other edge
 * has more chips past it too.
 */
function crossing(band: HTMLElement, edge: 'start' | 'end') {
  const chip = (edge === 'start' ? band.firstElementChild : band.lastElementChild)!;
  const box = chip.getBoundingClientRect();
  const middle = box.left + box.width / 2 - band.getBoundingClientRect().left + band.scrollLeft;

  return edge === 'start' ? middle : middle - band.clientWidth;
}

/** Scrolls the band and waits two frames: the edges are written, and the gradients laid. */
async function scrollTo(band: HTMLElement, left: number) {
  band.scrollLeft = left;
  await new Promise((resolve) => requestAnimationFrame(resolve));
  await new Promise((resolve) => requestAnimationFrame(resolve));
}

/** The first chip's place in the band's content, and the band's scroll length. */
function extent(band: HTMLElement) {
  const first = band.firstElementChild!.getBoundingClientRect().left;

  return {
    first: Math.round(first - band.getBoundingClientRect().left + band.scrollLeft),
    length: band.scrollWidth,
  };
}

/**
 * How far the band's outermost pixel column at one edge stands from its
 * ground, across the chips' height: the mean, over those pixels, of the
 * largest distance of a colour channel. The ground is read in the same
 * column, in the band's padding above the chips. A chip drawn there unfaded
 * stands at least 16 from it, the step from the band's ground to a chip's own.
 */
async function ink(band: HTMLElement, edge: 'start' | 'end') {
  const base64 = await page.screenshot({ element: band, base64: true, save: false });
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  const context = canvas.getContext('2d')!;
  context.drawImage(bitmap, 0, 0);
  const x = edge === 'start' ? 0 : bitmap.width - 1;
  const { data } = context.getImageData(x, 0, 1, bitmap.height);
  const rect = band.getBoundingClientRect();
  const chip = band.children[0]!.getBoundingClientRect();
  const scale = bitmap.height / rect.height;
  const top = Math.ceil((chip.top - rect.top) * scale);
  const bottom = Math.floor((chip.bottom - rect.top) * scale);
  const above = Math.floor(top / 2);
  let total = 0;

  for (let row = top; row < bottom; row += 1) {
    const channels = [0, 1, 2].map((channel) =>
      Math.abs(data[row * 4 + channel]! - data[above * 4 + channel]!),
    );
    total += Math.max(...channels);
  }

  return total / (bottom - top);
}
