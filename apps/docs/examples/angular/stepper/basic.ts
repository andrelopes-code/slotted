import { Component } from '@angular/core';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-basic',
  imports: [SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div slStepper [defaultStep]="1" [messages]="{ label: 'Checkout' }">
      <ol slStepperList>
        <li slStepperStep [complete]="true" label="Cart"></li>
        <li slStepperStep label="Address"></li>
        <li slStepperStep label="Payment"></li>
        <li slStepperStep label="Review"></li>
      </ol>
    </div>
  `,
})
export class StepperBasic {}
