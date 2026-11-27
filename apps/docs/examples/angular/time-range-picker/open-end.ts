import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-open-end',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeRangePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Shift starting at 09:00</label>
        <div
          slTimeRangePicker
          defaultPosition="end"
          [defaultValue]="openEnd"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>The panel opens on the end, which completes the run.</span>
      </div>
      <div slField>
        <label slFieldLabel>Deliveries until 17:00</label>
        <div
          slTimeRangePicker
          [defaultValue]="openStart"
          [hourCycle]="24"
          [referenceTime]="now"
        ></div>
      </div>
    </div>
  `,
})
export class TimeRangePickerOpenEnd {
  protected readonly now = plainTime(8, 20);
  protected readonly openEnd = { start: plainTime(9), end: null };
  protected readonly openStart = { start: null, end: plainTime(17) };
}
