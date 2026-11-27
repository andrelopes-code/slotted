import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-day-window',
  imports: [SlDateTimeRangePicker, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Warehouse visit</label>
      <div
        slDateTimeRangePicker
        [defaultValue]="visit"
        [hourCycle]="24"
        locale="en-US"
        [maxTime]="closes"
        [minTime]="opens"
        [step]="1800"
        [today]="today"
      ></div>
      <span slFieldDescription>Receiving is open from 08:00 to 18:00, in half hours.</span>
    </div>
  `,
})
export class DateTimeRangePickerDayWindow {
  protected readonly today = plainDate(2026, 9, 10);
  protected readonly opens = plainTime(8);
  protected readonly closes = plainTime(18);
  protected readonly visit = {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(9)),
    end: plainDateTime(plainDate(2026, 9, 16), plainTime(16, 30)),
  };
}
