import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlTimeRangePicker } from '@slotted/angular/time-range-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-range-picker-basic',
  imports: [SlField, SlFieldLabel, SlTimeRangePicker],
  template: `
    <div slField>
      <label slFieldLabel>Dock appointment</label>
      <div slTimeRangePicker [defaultValue]="booking" [hourCycle]="24" [referenceTime]="now"></div>
    </div>
  `,
})
export class TimeRangePickerBasic {
  protected readonly now = plainTime(8, 20);
  protected readonly booking = { start: plainTime(9), end: plainTime(11, 45) };
}
