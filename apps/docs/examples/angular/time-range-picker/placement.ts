import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGrid } from '@slotted/angular/grid';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-placement',
  imports: [SlField, SlFieldLabel, SlGrid, SlTimeRangePicker],
  template: `
    <div slGrid [columns]="2" [gap]="4" minItemWidth="xs">
      @for (placement of placements; track placement) {
        <div slField>
          <label slFieldLabel>{{ placement }}</label>
          <div
            slTimeRangePicker
            [defaultValue]="booking"
            [hourCycle]="24"
            [placement]="placement"
            [referenceTime]="now"
          ></div>
        </div>
      }
    </div>
  `,
})
export class TimeRangePickerPlacement {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
  protected readonly placements = [
    'bottom-start',
    'bottom',
    'bottom-end',
    'top-start',
    'top',
    'top-end',
  ] as const;
}
