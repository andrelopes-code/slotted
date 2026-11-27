import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-appearance',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Small, outline</label>
        <div
          slTimeRangePicker
          size="sm"
          variant="outline"
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Medium, subtle</label>
        <div
          slTimeRangePicker
          size="md"
          variant="subtle"
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Large, plain</label>
        <div
          slTimeRangePicker
          size="lg"
          variant="plain"
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
    </div>
  `,
})
export class TimeRangePickerAppearance {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
}
