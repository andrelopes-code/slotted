import { Component } from '@angular/core';
import { SlCalendar } from '@slotted/angular/calendar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-calendar-locale',
  imports: [SlCalendar, SlInline, SlStack, SlText],
  template: `
    <div slInline [gap]="6">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Hamburg warehouse, de-DE</p>
        <div slCalendar aria-label="Hamburg inbound date" locale="de-DE" [today]="today"></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">São Paulo warehouse, pt-BR, week from Monday</p>
        <div
          slCalendar
          aria-label="São Paulo inbound date"
          locale="pt-BR"
          [firstDayOfWeek]="1"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class CalendarLocale {
  protected readonly today = plainDate(2026, 10, 14);
}
