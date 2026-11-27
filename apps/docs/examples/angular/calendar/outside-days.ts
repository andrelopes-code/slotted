import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-outside-days',
  imports: [SlCalendar, SlInline, SlStack, SlText],
  template: `
    <div slInline [gap]="6">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">shown</p>
        <div
          slCalendar
          aria-label="Dispatch date, outside days shown"
          outsideDays="shown"
          [today]="today"
        ></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">selectable</p>
        <div
          slCalendar
          aria-label="Dispatch date, outside days selectable"
          outsideDays="selectable"
          [today]="today"
        ></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">hidden</p>
        <div
          slCalendar
          aria-label="Dispatch date, outside days hidden"
          outsideDays="hidden"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class CalendarOutsideDays {
  protected readonly today = plainDate(2026, 10, 14);
}
