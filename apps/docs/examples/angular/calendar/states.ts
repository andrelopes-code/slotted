import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-states',
  imports: [SlCalendar, SlInline, SlStack, SlText],
  template: `
    <div slInline [gap]="6">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">readOnly, set by the carrier</p>
        <div
          slCalendar
          readOnly
          aria-label="Confirmed pickup"
          [defaultValue]="value"
          [today]="today"
        ></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">invalid, no slot left</p>
        <div
          slCalendar
          invalid
          aria-label="Requested pickup"
          [defaultValue]="value"
          [today]="today"
        ></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">disabled, order shipped</p>
        <div
          slCalendar
          disabled
          aria-label="Shipped pickup"
          [defaultValue]="value"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class CalendarStates {
  protected readonly value = plainDate(2026, 10, 20);
  protected readonly today = plainDate(2026, 10, 14);
}
