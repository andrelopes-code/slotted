import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate, toISODate, type PlainDate } from '@slotted/core/date';

const LAST_INCLUDED_DAY = '2026-10-18';

@Component({
  selector: 'app-calendar-range',
  imports: [SlCalendar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slCalendar
        aria-label="Pallet storage period"
        selectionMode="range"
        [defaultValue]="period"
        [isDateOver]="isOverLimit"
        [today]="today"
      ></div>
      <p slText size="sm" tone="muted">
        The storage contract covers 7 days. Days after October 18 are over the limit.
      </p>
    </div>
  `,
})
export class CalendarRange {
  protected readonly period = { start: plainDate(2026, 10, 12), end: plainDate(2026, 10, 21) };
  protected readonly today = plainDate(2026, 10, 14);

  protected readonly isOverLimit = (date: PlainDate) => toISODate(date) > LAST_INCLUDED_DAY;
}
