import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-form',
  imports: [SlButton, SlDateTimeRangePicker, SlField, SlFieldLabel, SlInline, SlStack, SlText],
  template: `
    <form (submit)="submit($event)">
      <div slStack [gap]="4">
        <div slField>
          <label slFieldLabel>Pickup window</label>
          <div
            slDateTimeRangePicker
            [clearable]="true"
            [defaultValue]="scheduled"
            endName="to"
            [hourCycle]="24"
            locale="en-US"
            startName="from"
            [today]="today"
          ></div>
        </div>
        <div slInline align="center" [gap]="3">
          <button slButton type="submit">Book pickup</button>
          <button slButton tone="secondary" type="reset" variant="ghost">Reset</button>
        </div>
        @if (sent(); as value) {
          <span slText size="sm" tone="muted">Sent {{ value }}</span>
        }
      </div>
    </form>
  `,
})
export class DateTimeRangePickerForm {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly sent = signal<string | null>(null);
  protected readonly scheduled = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
    end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
  };

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    this.sent.set(`from=${String(data.get('from'))} to=${String(data.get('to'))}`);
  }
}
