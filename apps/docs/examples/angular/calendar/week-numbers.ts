import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-week-numbers',
  imports: [SlCalendar],
  template: `
    <div
      slCalendar
      aria-label="Reporting weeks"
      fixedWeeks
      selectionMode="range"
      weekNumbers
      [defaultValue]="week"
      [firstDayOfWeek]="1"
      [today]="today"
    ></div>
  `,
})
export class CalendarWeekNumbers {
  protected readonly week = { start: plainDate(2026, 10, 12), end: plainDate(2026, 10, 18) };
  protected readonly today = plainDate(2026, 10, 14);
}
