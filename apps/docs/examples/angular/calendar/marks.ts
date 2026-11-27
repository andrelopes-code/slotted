import { Component } from '@angular/core';
import { SlCalendar, type CalendarMark } from '@slotted/angular/calendar';
import { plainDate, toISODate, type PlainDate } from '@slotted/core/date';

const SHIPMENTS: ReadonlyMap<string, CalendarMark> = new Map<string, CalendarMark>([
  ['2026-10-06', { count: 2, tone: 'success' }],
  ['2026-10-08', { count: 1, tone: 'info' }],
  ['2026-10-13', { count: 3, tone: 'warning' }],
  ['2026-10-15', { count: 1, tone: 'danger' }],
  ['2026-10-20', { count: 2, tone: 'accent' }],
  ['2026-10-22', { count: 1, tone: 'success' }],
]);

@Component({
  selector: 'app-calendar-marks',
  imports: [SlCalendar],
  template: `
    <div
      slCalendar
      aria-label="Inbound shipments"
      outsideDays="hidden"
      [isDateInert]="hasNoShipment"
      [marks]="shipments"
      [today]="today"
    ></div>
  `,
})
export class CalendarMarks {
  protected readonly shipments = SHIPMENTS;
  protected readonly today = plainDate(2026, 10, 14);

  protected readonly hasNoShipment = (date: PlainDate) => !SHIPMENTS.has(toISODate(date));
}
