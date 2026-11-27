import { Component, signal } from '@angular/core';
import { SlCalendar, type CalendarView } from '@slotted/angular/calendar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-views',
  imports: [SlCalendar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slCalendar
        aria-label="Supplier contract start"
        defaultView="year"
        [defaultValue]="start"
        [today]="today"
        (viewChange)="view.set($event)"
      ></div>
      <p slText size="sm" tone="muted">Showing the {{ view() }} view.</p>
    </div>
  `,
})
export class CalendarViews {
  protected readonly start = plainDate(2023, 3, 15);
  protected readonly today = plainDate(2026, 10, 14);
  protected readonly view = signal<CalendarView>('year');
}
