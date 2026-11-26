import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import {
  provideStepperDefaults,
  SlStepper,
  SlStepperList,
  SlStepperStep,
} from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-defaults',
  imports: [SlStack, SlStepper, SlStepperList, SlStepperStep],
  providers: [provideStepperDefaults({ labelPlacement: 'bottom', linear: true })],
  template: `
    <div slStack [gap]="8">
      <div slStepper [defaultStep]="1" [messages]="{ label: 'Payroll run' }">
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Hours"></li>
          <li slStepperStep label="Deductions"></li>
          <li slStepperStep label="Approval"></li>
          <li slStepperStep label="Payment"></li>
        </ol>
      </div>
      <div slStepper [defaultStep]="1" labelPlacement="end" [messages]="{ label: 'Bonus run' }">
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Targets"></li>
          <li slStepperStep label="Approval"></li>
          <li slStepperStep label="Payment"></li>
        </ol>
      </div>
    </div>
  `,
})
export class StepperDefaults {}
