import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-shortcuts',
  imports: [SlField, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Shift change</label>
        <div slTimePicker [defaultValue]="change" [presets]="shifts" [referenceTime]="now"></div>
      </div>
      <div slField>
        <label slFieldLabel>Courier pickup</label>
        <div slTimePicker [offsets]="courier" [referenceTime]="now"></div>
      </div>
    </div>
  `,
})
export class TimePickerShortcuts {
  protected readonly now = plainTime(10, 20);
  protected readonly change = plainTime(14, 30);
  protected readonly courier = [900, 3600];
  protected readonly shifts = [
    { label: 'Start of shift', value: plainTime(8) },
    { label: 'Lunch', value: plainTime(12) },
    { label: 'Close of business', value: () => plainTime(17, 30) },
  ];
}
