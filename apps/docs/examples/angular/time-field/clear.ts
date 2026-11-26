import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-clear',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Pickup time</label>
        <div
          slTimeField
          clearable
          [defaultValue]="pickup"
          [messages]="{ clear: 'Clear pickup time' }"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Return time</label>
        <div slTimeField clearable></div>
      </div>
    </div>
  `,
})
export class TimeFieldClear {
  protected readonly pickup = { hour: 8, minute: 0, second: 0 };
}
