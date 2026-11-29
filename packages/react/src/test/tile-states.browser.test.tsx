import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';

import { plainDate, plainTime } from '@slotted/core/date';

import { Calendar } from '../calendar';
import { Clock } from '../clock';

/**
 * A grid of choices — the days of a month, its months, its years, the hours of
 * a clock — draws one tile per choice. A tile keeps its box through every
 * state, rests on the surface it stands on, and answers the pointer with the
 * neutral wash a day takes. The month and year tiles rested on
 * `--slotted-surface-sunken`, pure black on a #111111 popover in the dark
 * scheme, and the clock answered the pointer with an accent wash darker than
 * that popover (#0b0f18).
 */
const SCHEMES = ['light', 'dark'] as const;

afterEach(() => {
  document.documentElement.removeAttribute('data-slotted-scheme');
});

describe.each(SCHEMES)('the tiles of a grid of choices, in the %s scheme', (scheme) => {
  it('keeps a chosen day the box of every other day', () => {
    document.documentElement.setAttribute('data-slotted-scheme', scheme);
    const { container } = render(
      <Calendar
        aria-label="Probe"
        defaultValue={plainDate(2026, 10, 14)}
        today={plainDate(2026, 10, 2)}
      />,
    );

    const chosen = container.querySelector('[data-part-cell][data-selected] [data-part-day]')!;
    const plain = container.querySelector(
      '[data-part-cell]:not([data-selected], [data-outside-month]) [data-part-day]:not([data-today])',
    )!;

    expect(box(chosen)).toEqual(box(plain));
  });

  it.each(['month', 'year'] as const)(
    'rests a %s on the surface and washes it as a day',
    async (view) => {
      document.documentElement.setAttribute('data-slotted-scheme', scheme);
      const { container } = render(
        <div>
          <Calendar aria-label="Day" defaultValue={plainDate(2026, 10, 14)} />
          <Calendar aria-label="Period" defaultValue={plainDate(2026, 10, 14)} defaultView={view} />
        </div>,
      );
      const [days, periods] = container.querySelectorAll('[data-ui-calendar][data-part-root]');
      const period = periods!.querySelector('[data-part-period]:not([data-selected])')!;
      const day = days!.querySelector(
        '[data-part-cell]:not([data-selected], [data-outside-month]) [data-part-day]',
      )!;

      expect(getComputedStyle(period).backgroundColor).toBe('rgba(0, 0, 0, 0)');

      expect(await hovered(period)).toBe(await hovered(day));
    },
  );

  it('rests an hour on the surface and washes it as a day', async () => {
    document.documentElement.setAttribute('data-slotted-scheme', scheme);
    const { container } = render(
      <div>
        <Calendar aria-label="Day" defaultValue={plainDate(2026, 10, 14)} />
        <Clock aria-label="Hour" defaultValue={plainTime(14, 30)} />
      </div>,
    );
    const hour = container.querySelector('[data-part-hour]:not([data-selected], [data-now])')!;
    const day = container.querySelector(
      '[data-part-cell]:not([data-selected], [data-outside-month]) [data-part-day]',
    )!;

    expect(getComputedStyle(hour).backgroundColor).toBe('rgba(0, 0, 0, 0)');

    expect(await hovered(hour)).toBe(await hovered(day));
  });
});

describe('the stated times of a clock', () => {
  /* The 10:10 window of the docs example read "10:10 AM booked" in a third of
     the row: 101px of text in an 89px tile, drawn under the next one. */
  it('draws every time whole, and no two over each other', () => {
    const { container } = render(
      <div style={{ inlineSize: 336 }}>
        <Clock
          aria-label="Probe"
          isTimeUnavailable={(time) => time.hour === 10}
          options={[plainTime(8, 40), plainTime(9, 20), plainTime(10, 10), plainTime(13, 45)]}
          renderSlot={(slot) => (slot.unavailable ? `${slot.label} booked` : slot.label)}
        />
      </div>,
    );
    const slots = [...container.querySelectorAll('[data-part-slot]')];

    for (const slot of slots) {
      expect(slot.scrollWidth, slot.textContent ?? '').toBeLessThanOrEqual(slot.clientWidth);
    }

    const boxes = slots.map((slot) => slot.getBoundingClientRect());
    for (const [index, a] of boxes.entries()) {
      for (const b of boxes.slice(index + 1)) {
        const apart =
          a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
        expect(apart).toBe(true);
      }
    }
  });
});

function box(element: Element) {
  const { width, height } = element.getBoundingClientRect();

  return { width, height };
}

/** The ground under the pointer, once the transition has finished. */
async function hovered(element: Element): Promise<string> {
  await userEvent.hover(element);
  await Promise.all(element.getAnimations().map((animation) => animation.finished));

  return getComputedStyle(element).backgroundColor;
}
