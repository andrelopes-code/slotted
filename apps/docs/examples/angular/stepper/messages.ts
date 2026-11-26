import { Component } from '@angular/core';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-messages',
  imports: [SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div
      slStepper
      [defaultStep]="1"
      linear
      [messages]="{
        complete: 'done',
        current: 'in progress',
        label: 'Warehouse transfer',
        position: 'Stage {index} of {count}',
        unavailable: 'locked',
      }"
    >
      <ol slStepperList>
        <li slStepperStep [complete]="true" label="Pick list"></li>
        <li slStepperStep label="Loading"></li>
        <li slStepperStep label="Transit"></li>
        <li slStepperStep label="Receiving"></li>
      </ol>
    </div>
  `,
})
export class StepperMessages {}
