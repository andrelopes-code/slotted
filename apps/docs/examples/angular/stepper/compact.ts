import { Component } from '@angular/core';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-compact',
  imports: [SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div
      slStepper
      [defaultStep]="2"
      [messages]="{ label: 'Inbound shipment' }"
      orientation="horizontal"
    >
      <ol slStepperList>
        <li slStepperStep [complete]="true" label="Booked"></li>
        <li slStepperStep [complete]="true" label="Departed"></li>
        <li slStepperStep label="Customs"></li>
        <li slStepperStep label="Unloading"></li>
        <li slStepperStep label="Put away"></li>
      </ol>
    </div>
  `,
})
export class StepperCompact {}
