import { plainDate, plainDateTime } from '@slotted/core/date';
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { EventCalendar } from './index';
import { contrast } from '../test/contrast';
import type { EventCalendarCalendar } from './index';

const CALENDARS: EventCalendarCalendar[] = [
  { key: 'receiving', label: 'Receiving', color: 1 },
  { key: 'shipping', label: 'Shipping', color: 2 },
];

/**
 * Below 960 pixels the navigation spans the last two columns of the header's
 * first row and the filter stands in the third alone. The navigation is wider
 * than the filter and its start margin, so the fourth column took the rest and
 * stood empty: the filter stopped eight pixels short of the edge the views and
 * the navigation are drawn to. The filter reaches the end edge at every width.
 */
describe('the header of an event calendar', () => {
  it.each(
    ([400, 480, 630, 800, 1200] as const).flatMap((width) =>
      ([false, true] as const).map((actions) => ({ actions, width })),
    ),
  )('ends on the end edge at $width px, actions $actions', ({ actions, width }) => {
    const { container } = render(
      <div style={{ inlineSize: width }}>
        <EventCalendar
          actions={actions ? <button type="button">New event</button> : undefined}
          aria-label="Operations"
          calendars={CALENDARS}
          defaultDate={plainDate(2026, 10, 14)}
          events={[]}
        />
      </div>,
    );
    const root = container.querySelector('[data-ui="event-calendar"]')!.getBoundingClientRect();
    const last = container.querySelector(
      actions ? '[data-part="actions"]' : '[data-part="filter"]',
    )!;

    expect(last.getBoundingClientRect().right).toBeCloseTo(root.right, 0);
  });
});

/**
 * An event whose detail is open is the solid slot: its calendar's color
 * darkened by a fifth, written in white. A cancelled event wrote its words in
 * the muted grey over that ground instead, because its rule set the color and
 * not the ink the slot replaces: grey on a dark slot, about 2:1. The open slot
 * holds its text ratio whatever the event's status.
 */
describe('an open event in a week', () => {
  it.each(['confirmed', 'tentative', 'cancelled'] as const)(
    'keeps its words legible on the solid slot when %s',
    (status) => {
      const day = plainDate(2026, 10, 14);
      /* Wide enough for a week of columns: narrower, a week is drawn as a list. */
      const { container } = render(
        <div style={{ inlineSize: 900 }}>
          <EventCalendar
            aria-label="Operations"
            calendars={CALENDARS}
            defaultDate={day}
            defaultView="week"
            events={[
              {
                id: 'pallet-recall',
                title: 'Pallet recall call',
                calendar: 'shipping',
                status,
                start: plainDateTime(day, { hour: 9, minute: 0, second: 0 }),
                end: plainDateTime(day, { hour: 11, minute: 0, second: 0 }),
              },
            ]}
          />
        </div>,
      );
      const event = container.querySelector<HTMLElement>('[data-part="event"]')!;
      fireEvent.click(event);

      expect(event.hasAttribute('data-open')).toBe(true);
      const ground = getComputedStyle(event).backgroundColor;
      const title = getComputedStyle(event.querySelector('[data-part="event-title"]')!).color;
      expect(contrast(title, ground)).toBeGreaterThanOrEqual(4.5);
    },
  );
});
