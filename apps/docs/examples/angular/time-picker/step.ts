import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-step',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Dock slot</label>
        <div slTimePicker [defaultValue]="slot" [referenceTime]="now" [step]="300"></div>
        <span slFieldDescription>Offers a time every 5 minutes.</span>
      </div>
      <div slField>
        <label slFieldLabel>Pickup window</label>
        <div
          slTimePicker
          [defaultValue]="window"
          [hourCycle]="24"
          [min]="earliest"
          [referenceTime]="now"
          [step]="1800"
        ></div>
        <span slFieldDescription>
          Offers 08:10, 08:40, 09:10 and so on, counted from the minimum.
        </span>
      </div>
    </div>
  `,
})
export class TimePickerStep {
  protected readonly now = plainTime(10, 20);
  protected readonly slot = plainTime(14, 30);
  protected readonly window = plainTime(8, 40);
  protected readonly earliest = plainTime(8, 10);
}
