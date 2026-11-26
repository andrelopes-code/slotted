import { Component } from '@angular/core';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-content',
  imports: [SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div slStepper [defaultStep]="2" [messages]="{ label: 'Quarter close' }">
      <ol slStepperList>
        <li
          slStepperStep
          [complete]="true"
          description="Signed 3 April"
          label="Intercompany reconciliation and eliminations"
        ></li>
        <li slStepperStep [complete]="true" label="Accruals"></li>
        <li slStepperStep description="14 open items" label="Foreign currency revaluation"></li>
        <li slStepperStep label="Tax"></li>
        <li slStepperStep description="Due 21 April" label="Consolidation and group reporting"></li>
        <li slStepperStep label="Sign-off"></li>
      </ol>
    </div>
  `,
})
export class StepperContent {}
