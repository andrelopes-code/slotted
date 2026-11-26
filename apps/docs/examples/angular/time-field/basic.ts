import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-basic',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlTimeField],
  template: `
    <div slField>
      <label slFieldLabel>Pickup time</label>
      <div slTimeField [defaultValue]="pickup"></div>
      <span slFieldDescription>The carrier collects from the dock at this time.</span>
    </div>
  `,
})
export class TimeFieldBasic {
  protected readonly pickup = { hour: 14, minute: 30, second: 0 };
}
