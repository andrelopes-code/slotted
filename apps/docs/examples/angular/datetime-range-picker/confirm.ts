import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-confirm',
  imports: [SlDateTimeRangePicker, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Applied with a button</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Written on every change</label>
        <div
          slDateTimeRangePicker
          [confirm]="false"
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerConfirm {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly run = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
    end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
  };
}
