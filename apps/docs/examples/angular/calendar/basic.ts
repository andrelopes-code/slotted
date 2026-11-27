import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-basic',
  imports: [SlCalendar],
  template: `
    <div slCalendar aria-label="Delivery date" [defaultValue]="delivery" [today]="today"></div>
  `,
})
export class CalendarBasic {
  protected readonly delivery = plainDate(2026, 10, 20);
  protected readonly today = plainDate(2026, 10, 14);
}
