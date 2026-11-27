import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGrid } from '@slotted/angular/grid';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-placement',
  imports: [SlField, SlFieldLabel, SlGrid, SlTimePicker],
  template: `
    <div slGrid [columns]="2" [gap]="4" minItemWidth="xs">
      @for (placement of placements; track placement) {
        <div slField>
          <label slFieldLabel>{{ placement }}</label>
          <div
            slTimePicker
            [defaultValue]="pickup"
            [placement]="placement"
            [referenceTime]="now"
          ></div>
        </div>
      }
    </div>
  `,
})
export class TimePickerPlacement {
  protected readonly now = plainTime(10, 20);
  protected readonly pickup = plainTime(14, 30);
  protected readonly placements = [
    'bottom-start',
    'bottom',
    'bottom-end',
    'top-start',
    'top',
    'top-end',
  ] as const;
}
