import { Component } from '@angular/core';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-states',
  imports: [SlField, SlFieldError, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Receiving opens, read-only</label>
        <div slTimeField readOnly [defaultValue]="receiving"></div>
      </div>
      <div slField>
        <label slFieldLabel>Last pickup, disabled</label>
        <div slTimeField disabled [defaultValue]="lastPickup"></div>
      </div>
      <div slField invalid>
        <label slFieldLabel>Order cutoff, invalid</label>
        <div slTimeField [defaultValue]="cutoff"></div>
        <span slFieldError>The cutoff must be before the last pickup.</span>
      </div>
      <div slField>
        <label slFieldLabel>Delivery window starts, required</label>
        <div slTimeField required></div>
      </div>
    </div>
  `,
})
export class TimeFieldStates {
  protected readonly receiving = { hour: 6, minute: 0, second: 0 };
  protected readonly lastPickup = { hour: 17, minute: 30, second: 0 };
  protected readonly cutoff = { hour: 19, minute: 0, second: 0 };
}
