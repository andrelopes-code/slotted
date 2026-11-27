import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-times',
  imports: [SlDateTimeRangePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Driver shift</label>
      <div
        slDateTimeRangePicker
        [defaultValue]="shift"
        [hourCycle]="24"
        locale="en-US"
        [options]="slots"
        [today]="today"
      ></div>
      <span slFieldDescription>Shifts start and end at 08:00, 10:30, 14:00 or 17:00.</span>
    </div>
  `,
})
export class DateTimeRangePickerTimes {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly slots = [plainTime(8), plainTime(10, 30), plainTime(14), plainTime(17)];
  protected readonly shift = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(8)),
    end: plainDateTime(plainDate(2026, 9, 15), plainTime(14)),
  };
}
