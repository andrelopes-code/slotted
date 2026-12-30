import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDateField, type DateFieldChangeRequest } from '@slotted/angular/date-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import {
  addDays,
  createDateFormat,
  plainDate,
  type PlainDate,
  type SegmentState,
} from '@slotted/core/date';

const TODAY = plainDate(2026, 9, 30);
const words = createDateFormat({ locale: 'en-US' });

@Component({
  selector: 'app-date-field-controlled',
  imports: [SlButton, SlDateField, SlField, SlFieldDescription, SlFieldLabel, SlInline, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Payment due</label>
        <div slDateField locale="en-US" [value]="due()" (valueChangeRequest)="change($event)"></div>
        <span slFieldDescription>{{ summary() }}</span>
      </div>
      <div slInline [gap]="2">
        <button slButton size="sm" tone="secondary" variant="outline" (click)="due.set(net30)">
          Net 30
        </button>
        <button slButton size="sm" tone="secondary" variant="outline" (click)="due.set(net60)">
          Net 60
        </button>
        <button slButton size="sm" tone="secondary" variant="ghost" (click)="due.set(null)">
          No due date
        </button>
      </div>
    </div>
  `,
})
export class DateFieldControlled {
  protected readonly net30 = addDays(TODAY, 30);
  protected readonly net60 = addDays(TODAY, 60);
  protected readonly due = signal<PlainDate | null>(this.net30);
  private readonly draft = signal('');

  protected summary(): string {
    const due = this.due();
    if (due !== null) return `Reminder on ${words.describe(due)}.`;
    const draft = this.draft();
    return `No complete date yet. Draft: ${draft === '' ? 'empty' : draft}.`;
  }

  protected change(request: DateFieldChangeRequest): void {
    this.due.set(request.value);
    this.draft.set(describeDraft(request.segments));
  }
}

function describeDraft({ day, month, year }: SegmentState): string {
  const parts = [
    month === null ? null : `month ${month}`,
    day === null ? null : `day ${day}`,
    year === null ? null : `year ${year}`,
  ];

  return parts.filter((part) => part !== null).join(', ');
}
