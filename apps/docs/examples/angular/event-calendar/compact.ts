import { Component } from '@angular/core';
import {
  SlEventCalendar,
  type CalendarEvent,
  type EventCalendarCalendar,
} from '@slotted/angular/event-calendar';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (month: number, day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, month, day), { hour, minute, second: 0 });

const CALENDARS: EventCalendarCalendar[] = [
  { key: 'receiving', label: 'Receiving', color: 1 },
  { key: 'shipping', label: 'Shipping', color: 2 },
  { key: 'finance', label: 'Finance', color: 3 },
];

const EVENTS: CalendarEvent[] = [
  {
    id: 'cycle-count',
    title: 'Cycle count, aisle 12',
    calendar: 'receiving',
    start: at(10, 14, 9),
    end: at(10, 14, 11),
  },
  {
    id: 'carrier-pickup',
    title: 'Carrier pickup',
    calendar: 'shipping',
    start: at(10, 14, 15),
    end: at(10, 14, 16),
  },
  {
    id: 'vendor-review',
    title: 'Vendor review',
    calendar: 'finance',
    start: at(10, 21, 10),
    end: at(10, 21, 11),
  },
];

@Component({
  selector: 'app-event-calendar-compact',
  imports: [SlEventCalendar],
  template: `
    <div
      slEventCalendar
      [defaultDate]="date"
      [calendars]="calendars"
      compact="keep"
      [events]="events"
      [now]="now"
      [timeZone]="zone"
    ></div>
  `,
})
export class EventCalendarCompactExample {
  protected readonly date = DATE;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly calendars = CALENDARS;
  protected readonly events = EVENTS;
}
