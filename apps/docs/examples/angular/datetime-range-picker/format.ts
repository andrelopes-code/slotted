import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const TODAY = plainDate(2026, 9, 10);
const DAY = plainDate(2026, 9, 14);
const NEXT = plainDate(2026, 9, 17);

@Component({
  selector: 'app-datetime-range-picker-format',
  imports: [SlDateTimeRangePicker, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>12-hour clock</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="clock"
          [hourCycle]="12"
          locale="en-US"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Whole hours</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="hours"
          granularity="hour"
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>To the second</label>
        <div
          slDateTimeRangePicker
          [defaultValue]="seconds"
          granularity="second"
          [hourCycle]="24"
          locale="en-US"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerFormat {
  protected readonly today = TODAY;
  protected readonly clock = {
    start: plainDateTime(DAY, plainTime(17)),
    end: plainDateTime(NEXT, plainTime(10, 30)),
  };
  protected readonly hours = {
    start: plainDateTime(DAY, plainTime(17)),
    end: plainDateTime(NEXT, plainTime(10)),
  };
  protected readonly seconds = {
    start: plainDateTime(DAY, plainTime(17, 0, 30)),
    end: plainDateTime(NEXT, plainTime(10, 30, 45)),
  };
}
