import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-appearance',
  imports: [SlDateTimeRangePicker, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Small</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          size="sm"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Medium</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          size="md"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Large</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          size="lg"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Subtle</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
          variant="subtle"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Plain</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="run"
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
          variant="plain"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerAppearance {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly run = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
    end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
  };
}
