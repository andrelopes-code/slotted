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
    id: 'ocean-freight',
    title: 'Ocean freight arrival',
    calendar: 'receiving',
    location: 'Port of Newark',
    start: plainDate(2026, 10, 6),
    end: plainDate(2026, 10, 8),
  },
  {
    id: 'cycle-count',
    title: 'Cycle count, aisle 12',
    calendar: 'receiving',
    location: 'Warehouse A',
    start: at(10, 14, 9),
    end: at(10, 14, 11),
  },
  {
    id: 'carrier-pickup',
    title: 'Carrier pickup',
    calendar: 'shipping',
    location: 'Dock 4',
    start: at(10, 14, 15),
    end: at(10, 14, 16),
  },
  {
    id: 'pallet-recall',
    title: 'Pallet recall call',
    calendar: 'shipping',
    status: 'cancelled',
    start: at(10, 16, 13),
    end: at(10, 16, 14),
  },
  {
    id: 'vendor-review',
    title: 'Vendor review',
    calendar: 'finance',
    status: 'tentative',
    location: 'Room 2B',
    start: at(10, 21, 10),
    end: at(10, 21, 11),
  },
  {
    id: 'month-end-close',
    title: 'Month-end close',
    calendar: 'finance',
    start: plainDate(2026, 10, 30),
    end: plainDate(2026, 10, 30),
  },
];

@Component({
  selector: 'app-event-calendar-list',
  imports: [SlEventCalendar],
  template: `
    <div
      slEventCalendar
      [defaultDate]="date"
      [calendars]="calendars"
      defaultView="list"
      [events]="events"
      listRange="month"
      [now]="now"
      [timeZone]="zone"
    ></div>
  `,
})
export class EventCalendarListExample {
  protected readonly date = DATE;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly calendars = CALENDARS;
  protected readonly events = EVENTS;
}
