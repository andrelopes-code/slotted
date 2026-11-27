import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker, SlTimePickerFooter } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-confirm',
  imports: [SlField, SlFieldLabel, SlStack, SlTimePicker, SlTimePickerFooter],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Cutoff for same-day shipping</label>
        <div slTimePicker [defaultValue]="pickup" [referenceTime]="now">
          <span slTimePickerFooter>Orders after the cutoff ship tomorrow</span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Pickup time</label>
        <div slTimePicker [confirm]="false" [defaultValue]="pickup" [referenceTime]="now"></div>
      </div>
    </div>
  `,
})
export class TimePickerConfirm {
  protected readonly now = plainTime(10, 20);
  protected readonly pickup = plainTime(14, 30);
}
