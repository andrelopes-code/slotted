import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-basic',
  imports: [SlDateTimeRangePicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Trailer reservation</label>
      <div
        slDateTimeRangePicker
        [defaultValue]="reservation"
        [hourCycle]="24"
        locale="en-US"
        [today]="today"
      ></div>
    </div>
  `,
})
export class DateTimeRangePickerBasic {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly reservation = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
    end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
  };
}
