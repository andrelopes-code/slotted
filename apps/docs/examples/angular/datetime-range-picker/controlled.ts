import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import type {
  DateTimeRange,
  DateTimeRangePickerPosition,
} from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime, toISODateTime } from '@slotted/core/date';
import type { PlainDateTime } from '@slotted/core/date';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 9, day), plainTime(hour, minute));

@Component({
  selector: 'app-datetime-range-picker-controlled',
  imports: [
    SlButton,
    SlDateTimeRangePicker,
    SlField,
    SlFieldDescription,
    SlFieldLabel,
    SlInline,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Loan period</label>
        <div
          slDateTimeRangePicker
          [hourCycle]="24"
          locale="en-US"
          [position]="position()"
          [today]="today"
          [value]="run()"
          (positionChange)="position.set($event.value)"
          (valueChange)="run.set($event.value)"
        ></div>
        <span slFieldDescription>{{ summary() }}</span>
      </div>
      <div slInline [gap]="2">
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          (click)="position.set('start')"
        >
          Edit start
        </button>
        <button slButton size="sm" tone="secondary" variant="outline" (click)="position.set('end')">
          Edit end
        </button>
        <button slButton size="sm" tone="secondary" variant="outline" (click)="run.set(closed)">
          Monday to Thursday
        </button>
        <button slButton size="sm" tone="secondary" variant="ghost" (click)="run.set(openEnd)">
          Open end
        </button>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerControlled {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly openEnd: DateTimeRange = { start: at(14, 17), end: null };
  protected readonly closed: DateTimeRange = { start: at(14, 17), end: at(17, 10, 30) };
  protected readonly run = signal<DateTimeRange | null>(this.openEnd);
  protected readonly position = signal<DateTimeRangePickerPosition>('end');

  protected summary(): string {
    const run = this.run();

    return `Start ${this.moment(run?.start)}, end ${this.moment(run?.end)}. Editing the ${this.position()}.`;
  }

  private moment(value: PlainDateTime | null | undefined): string {
    return value == null ? 'open' : toISODateTime(value);
  }
}
