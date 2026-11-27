import { Component } from '@angular/core';
import { SlDateTimeRangePicker } from '@slotted/angular/datetime-range-picker';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';
import type { PlainDate, PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-range-picker-unavailable',
  imports: [SlDateTimeRangePicker, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Contiguous run</label>
        <div
          slDateTimeRangePicker
          [hourCycle]="24"
          [isDateUnavailable]="isClosed"
          [isTimeUnavailable]="isAtLunch"
          locale="en-US"
          [today]="today"
        ></div>
        <span slFieldDescription>September 19 is a holiday closure.</span>
      </div>
      <div slField>
        <label slFieldLabel>Run that may cross the closure</label>
        <div
          slDateTimeRangePicker
          [contiguous]="false"
          [hourCycle]="24"
          [isDateUnavailable]="isClosed"
          [isTimeUnavailable]="isAtLunch"
          locale="en-US"
          [today]="today"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeRangePickerUnavailable {
  protected readonly today = plainDate(2026, 9, 10);

  protected readonly isClosed = ({ day }: PlainDate): boolean => day === 19;

  protected readonly isAtLunch = ({ hour }: PlainTime, { day }: PlainDate): boolean =>
    day === 15 && hour === 12;
}
