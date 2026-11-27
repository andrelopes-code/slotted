import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-times',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Five-minute slots</label>
        <div
          slTimeRangePicker
          [defaultValue]="slots"
          [hourCycle]="24"
          [referenceTime]="now"
          [step]="300"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Hourly slots</label>
        <div
          slTimeRangePicker
          [defaultValue]="hourly"
          [hourCycle]="24"
          [referenceTime]="now"
          [step]="3600"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Shift change</label>
        <div
          slTimeRangePicker
          [defaultValue]="shift"
          [hourCycle]="24"
          [options]="shiftChanges"
          [referenceTime]="now"
        ></div>
      </div>
    </div>
  `,
})
export class TimeRangePickerTimes {
  protected readonly now = plainTime(8, 20);
  protected readonly slots = { start: plainTime(9), end: plainTime(9, 45) };
  protected readonly hourly = { start: plainTime(9), end: plainTime(12) };
  protected readonly shift = { start: plainTime(6), end: plainTime(14) };
  protected readonly shiftChanges = [6, 9, 12, 14, 18, 22].map((hour) => plainTime(hour));
}
