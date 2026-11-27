import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-basic',
  imports: [SlField, SlFieldLabel, SlTimePicker],
  template: `
    <div slField>
      <label slFieldLabel>Pickup time</label>
      <div slTimePicker [defaultValue]="pickup" [referenceTime]="now"></div>
    </div>
  `,
})
export class TimePickerBasic {
  protected readonly pickup = plainTime(14, 30);
  protected readonly now = plainTime(10, 20);
}
