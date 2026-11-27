import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { dayOfWeek, plainDate, toISODate, type PlainDate } from '@slotted/core/date';

/** Columbus Day, 2026. */
const HOLIDAYS = new Set(['2026-10-12']);

const isClosed = (date: PlainDate) =>
  dayOfWeek(date) === 0 || dayOfWeek(date) === 6 || HOLIDAYS.has(toISODate(date));

@Component({
  selector: 'app-calendar-bounds',
  imports: [SlCalendar],
  template: `
    <div
      slCalendar
      aria-label="Pickup date"
      [defaultValue]="pickup"
      [isDateUnavailable]="isClosed"
      [max]="last"
      [min]="first"
      [today]="today"
    ></div>
  `,
})
export class CalendarBounds {
  protected readonly pickup = plainDate(2026, 10, 15);
  protected readonly first = plainDate(2026, 10, 5);
  protected readonly last = plainDate(2026, 10, 30);
  protected readonly today = plainDate(2026, 10, 14);
  protected readonly isClosed = isClosed;
}
