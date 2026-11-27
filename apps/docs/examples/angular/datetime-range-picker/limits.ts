import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 9, day), plainTime(hour, minute));

@Component({
  selector: 'app-datetime-range-picker-limits',
  imports: [SlDateTimeRangePicker, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Within the limits</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="within"
          [hourCycle]="24"
          [lengthLabel]="billableDays"
          locale="en-US"
          [max]="max"
          [maxLength]="604800"
          [min]="min"
          [minLength]="86400"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Over the longest run</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="over"
          [hourCycle]="24"
          [lengthLabel]="billableDays"
          locale="en-US"
          [max]="max"
          [maxLength]="604800"
          [min]="min"
          [minLength]="86400"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerLimits {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly min = at(10, 8);
  protected readonly max = at(30, 18);
  protected readonly within = { start: at(14, 17), end: at(17, 10, 30) };
  protected readonly over = { start: at(14, 17), end: at(24, 10, 30) };

  protected readonly billableDays = (seconds: number): string =>
    `${String(Math.ceil(seconds / 86_400))} billable days`;
}
