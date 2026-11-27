import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-states',
  imports: [
    SlDateTimeRangePicker,
    SlField,
    SlFieldDescription,
    SlFieldError,
    SlFieldLabel,
    SlStack,
  ],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Delivery window</label>
        <div slDateTimeRangePicker [hourCycle]="24" locale="en-US" required [today]="today"></div>
        <span slFieldDescription>Required to book the carrier.</span>
      </div>
      <div slField>
        <label slFieldLabel>Billing period</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          invalid
          locale="en-US"
          [today]="today"
        ></div>
        <span slFieldError>The period overlaps the previous invoice.</span>
      </div>
      <div slField>
        <label slFieldLabel>Order window</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          readOnly
          [today]="today"
        ></div>
        <span slFieldDescription>Set when the order was placed.</span>
      </div>
      <div slField>
        <label slFieldLabel>Return window</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          disabled
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
        ></div>
        <span slFieldDescription>Returns open once the order is delivered.</span>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerStates {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly run = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
    end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
  };
}
