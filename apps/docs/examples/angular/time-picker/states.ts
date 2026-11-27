import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-states',
  imports: [SlField, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Disabled</label>
        <div slTimePicker disabled [defaultValue]="pickup" [referenceTime]="now"></div>
      </div>
      <div slField>
        <label slFieldLabel>Read only</label>
        <div slTimePicker readOnly [defaultValue]="pickup" [referenceTime]="now"></div>
      </div>
      <div slField>
        <label slFieldLabel>Invalid</label>
        <div slTimePicker invalid [defaultValue]="pickup" [referenceTime]="now"></div>
      </div>
      <div slField>
        <label slFieldLabel>Required</label>
        <div slTimePicker required [referenceTime]="now"></div>
      </div>
    </div>
  `,
})
export class TimePickerStates {
  protected readonly now = plainTime(10, 20);
  protected readonly pickup = plainTime(14, 30);
}
