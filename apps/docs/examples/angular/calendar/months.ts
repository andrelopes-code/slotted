import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-months',
  imports: [SlCalendar],
  template: `
    <div
      slCalendar
      aria-label="Seasonal staffing period"
      selectionMode="range"
      [defaultValue]="period"
      [months]="2"
      [today]="today"
    ></div>
  `,
})
export class CalendarMonths {
  protected readonly period = { start: plainDate(2026, 10, 26), end: plainDate(2026, 11, 6) };
  protected readonly today = plainDate(2026, 10, 14);
}
