import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { asDates, SlCalendar, type CalendarValue } from '@slotted/angular/calendar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { createDateFormat, plainDate, type PlainDate } from '@slotted/core/date';

const words = createDateFormat({ locale: 'en-US' });

@Component({
  selector: 'app-calendar-controlled',
  imports: [SlButton, SlCalendar, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slCalendar
        aria-label="Cycle count days"
        selectionMode="multiple"
        [today]="today"
        [value]="counts()"
        (valueChange)="set($event.value)"
      ></div>
      <p slText size="sm" tone="muted">{{ summary() }}</p>
      <div slInline [gap]="2">
        <button slButton size="sm" tone="secondary" variant="ghost" type="button" (click)="clear()">
          Clear all
        </button>
      </div>
    </div>
  `,
})
export class CalendarControlled {
  protected readonly today = plainDate(2026, 10, 14);
  protected readonly counts = signal<PlainDate[]>([
    plainDate(2026, 10, 8),
    plainDate(2026, 10, 22),
  ]);
  protected readonly summary = computed(() => {
    const counts = this.counts();
    return counts.length === 0
      ? 'No cycle counts scheduled.'
      : `Cycle counts on ${counts.map((date) => words.describe(date)).join('; ')}.`;
  });

  protected set(value: CalendarValue): void {
    this.counts.set(asDates(value));
  }

  protected clear(): void {
    this.counts.set([]);
  }
}
