import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-orientation',
  imports: [SlStack, SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div slStack [gap]="8">
      <div
        slStepper
        [defaultStep]="1"
        [messages]="{ label: 'Fulfillment' }"
        orientation="horizontal"
      >
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Order intake"></li>
          <li slStepperStep label="Picking"></li>
          <li slStepperStep label="Packing"></li>
          <li slStepperStep label="Dispatch"></li>
        </ol>
      </div>
      <div slStepper [defaultStep]="2" [messages]="{ label: 'Return' }" orientation="vertical">
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Request received"></li>
          <li slStepperStep [complete]="true" label="Item inspected"></li>
          <li slStepperStep label="Refund issued"></li>
        </ol>
      </div>
    </div>
  `,
})
export class StepperOrientation {}
