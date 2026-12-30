import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDateTimeField, type DateTimeFieldChangeRequest } from '@slotted/angular/datetime-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import {
  plainDate,
  plainDateTime,
  plainTime,
  toISODateTime,
  type DateTimeHalf,
  type PlainDateTime,
} from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-controlled',
  imports: [
    SlButton,
    SlDateTimeField,
    SlField,
    SlFieldDescription,
    SlFieldLabel,
    SlInline,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Dispatch</label>
        <div
          slDateTimeField
          locale="en-US"
          [value]="dispatch()"
          (valueChangeRequest)="change($event)"
        ></div>
        <span slFieldDescription>{{ summary() }}</span>
      </div>
      <div slInline [gap]="2">
        <button slButton size="sm" tone="secondary" variant="outline" (click)="select(morning)">
          Thursday 09:00
        </button>
        <button slButton size="sm" tone="secondary" variant="outline" (click)="select(afternoon)">
          Friday 16:00
        </button>
        <button slButton size="sm" tone="secondary" variant="ghost" (click)="select(null)">
          No dispatch
        </button>
      </div>
    </div>
  `,
})
export class DateTimeFieldControlled {
  protected readonly morning = plainDateTime(plainDate(2026, 10, 1), plainTime(9, 0));
  protected readonly afternoon = plainDateTime(plainDate(2026, 10, 2), plainTime(16, 0));
  protected readonly dispatch = signal<PlainDateTime | null>(this.morning);
  private readonly missing = signal<DateTimeHalf | null>(null);

  protected summary(): string {
    const value = this.dispatch();
    const missing = this.missing();
    if (value !== null) return `Dispatch set for ${toISODateTime(value)}.`;
    if (missing !== null) return `The ${missing} is missing, so there is no dispatch yet.`;

    return 'No dispatch scheduled.';
  }

  protected change(request: DateTimeFieldChangeRequest): void {
    this.dispatch.set(request.value);
    this.missing.set(request.incomplete);
  }

  protected select(value: PlainDateTime | null): void {
    this.dispatch.set(value);
    this.missing.set(null);
  }
}
