import { Component } from '@angular/core';
import {
  SlEventCalendar,
  type CalendarEvent,
  type EventCalendarCalendar,
  type WorkingHours,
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

const WORKING_HOURS: WorkingHours[] = [
  {
    days: [1, 2, 3, 4, 5],
    start: { hour: 8, minute: 0, second: 0 },
    end: { hour: 12, minute: 0, second: 0 },
  },
  {
    days: [1, 2, 3, 4, 5],
    start: { hour: 14, minute: 0, second: 0 },
    end: { hour: 18, minute: 0, second: 0 },
  },
];

const EVENTS: CalendarEvent[] = [
  {
    id: 'freeze',
    title: 'Peak season freeze',
    calendar: 'finance',
    start: plainDate(2026, 10, 13),
    end: plainDate(2026, 10, 14),
  },
  {
    id: 'inbound-planning',
    title: 'Inbound planning',
    calendar: 'receiving',
    start: at(10, 12, 8, 30),
    end: at(10, 12, 9, 30),
  },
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
    start: at(10, 14, 10),
    end: at(10, 14, 11, 30),
  },
  {
    id: 'dock-inspection',
    title: 'Dock 3 inspection',
    calendar: 'receiving',
    start: at(10, 14, 10, 30),
    end: at(10, 14, 12),
  },
  {
    id: 'customs-review',
    title: 'Customs hold review',
    calendar: 'finance',
    start: at(10, 15, 14),
    end: at(10, 15, 15),
  },
];

@Component({
  selector: 'app-event-calendar-week',
  imports: [SlEventCalendar],
  template: `
    <div
      slEventCalendar
      [defaultDate]="date"
      [calendars]="calendars"
      [dayHours]="hours"
      defaultView="week"
      [events]="events"
      [now]="now"
      [timeZone]="zone"
      weekends="hidden"
      [workingHours]="workingHours"
    ></div>
  `,
})
export class EventCalendarWeekExample {
  protected readonly date = DATE;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly calendars = CALENDARS;
  protected readonly events = EVENTS;
  protected readonly hours: readonly [number, number] = [7, 19];
  protected readonly workingHours = WORKING_HOURS;
}
