import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-limits',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Receiving window</label>
        <div
          slTimeRangePicker
          [defaultValue]="early"
          [hourCycle]="24"
          [max]="close"
          [min]="open"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>The dock opens at 06:00, so 05:30 is outside the bounds.</span>
      </div>
      <div slField>
        <label slFieldLabel>Cycle count slot</label>
        <div
          slTimeRangePicker
          [defaultValue]="short"
          [hourCycle]="24"
          [maxLength]="14400"
          [minLength]="1800"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>A slot lasts 30 minutes to 4 hours.</span>
      </div>
      <div slField>
        <label slFieldLabel>Pickup window</label>
        <div
          slTimeRangePicker
          [defaultValue]="booking"
          [hourCycle]="24"
          [isTimeUnavailable]="isLunch"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>
          The dock is closed from 12:00 to 12:59, so the clock offers no end after it.
        </span>
      </div>
      <div slField>
        <label slFieldLabel>Staged pickup</label>
        <div
          slTimeRangePicker
          [contiguous]="false"
          [defaultValue]="booking"
          [hourCycle]="24"
          [isTimeUnavailable]="isLunch"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>A run may span the closure.</span>
      </div>
    </div>
  `,
})
export class TimeRangePickerLimits {
  protected readonly now = plainTime(8, 20);
  protected readonly open = plainTime(6);
  protected readonly close = plainTime(20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly early = { start: plainTime(5, 30), end: plainTime(9) };
  protected readonly short = { start: plainTime(9), end: plainTime(9, 15) };
  protected readonly isLunch = (time: PlainTime) => time.hour === 12;
}
