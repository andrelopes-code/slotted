import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-format',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>12-hour clock</label>
        <div
          slTimeRangePicker
          locale="en-US"
          [defaultValue]="booking"
          [hourCycle]="12"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Hours only</label>
        <div
          slTimeRangePicker
          granularity="hour"
          [defaultValue]="hourly"
          [hourCycle]="24"
          [referenceTime]="now"
          [step]="3600"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>With seconds</label>
        <div
          slTimeRangePicker
          granularity="second"
          [defaultValue]="precise"
          [hourCycle]="24"
          [referenceTime]="now"
          [step]="60"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Length in slots</label>
        <div
          slTimeRangePicker
          [defaultValue]="booking"
          [hourCycle]="24"
          [lengthLabel]="inSlots"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>
          The panel and the trigger name write the run from 09:00 to 11:45 as 11 slots.
        </span>
      </div>
    </div>
  `,
})
export class TimeRangePickerFormat {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly hourly = { start: plainTime(9), end: plainTime(12) };
  protected readonly precise = { start: plainTime(9, 0, 30), end: plainTime(9, 45, 15) };
  protected readonly inSlots = (seconds: number) => `${String(Math.round(seconds / 900))} slots`;
}
