import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-appearance',
  imports: [SlField, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Small, outline</label>
        <div
          slTimePicker
          size="sm"
          variant="outline"
          [defaultValue]="pickup"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Medium, subtle</label>
        <div
          slTimePicker
          size="md"
          variant="subtle"
          [defaultValue]="pickup"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Large, plain</label>
        <div
          slTimePicker
          size="lg"
          variant="plain"
          [defaultValue]="pickup"
          [referenceTime]="now"
        ></div>
      </div>
    </div>
  `,
})
export class TimePickerAppearance {
  protected readonly now = plainTime(10, 20);
  protected readonly pickup = plainTime(14, 30);
}
