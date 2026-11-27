import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-states',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Disabled</label>
        <div
          slTimeRangePicker
          disabled
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Read only</label>
        <div
          slTimeRangePicker
          readOnly
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Invalid</label>
        <div
          slTimeRangePicker
          invalid
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Reversed</label>
        <div
          slTimeRangePicker
          [defaultValue]="reversed"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>The end is before the start, so the picker is invalid.</span>
      </div>
      <div slField>
        <label slFieldLabel>Required</label>
        <div slTimeRangePicker required [hourCycle]="24" [referenceTime]="now"></div>
      </div>
      <div slField>
        <label slFieldLabel>Clearable</label>
        <div
          slTimeRangePicker
          clearable
          [defaultValue]="booking"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
    </div>
  `,
})
export class TimeRangePickerStates {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly reversed = { start: plainTime(14), end: plainTime(9) };
}
