import { Component } from '@angular/core';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-linear',
  imports: [SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div slStepper [defaultStep]="1" linear [messages]="{ label: 'Month-end close' }">
      <ol slStepperList>
        <li slStepperStep [complete]="true" label="Reconcile banks"></li>
        <li slStepperStep [complete]="true" label="Post accruals"></li>
        <li slStepperStep label="Review variances"></li>
        <li slStepperStep label="Approve"></li>
        <li slStepperStep label="Publish"></li>
      </ol>
    </div>
  `,
})
export class StepperLinear {}
