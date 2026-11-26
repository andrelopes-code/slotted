import { Component } from '@angular/core';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-statuses',
  imports: [SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div
      slStepper
      [defaultStep]="2"
      [messages]="{ label: 'Supplier onboarding' }"
      orientation="vertical"
    >
      <ol slStepperList>
        <li
          slStepperStep
          [complete]="true"
          description="Verified on 4 March"
          label="Company profile"
        ></li>
        <li
          slStepperStep
          description="The certificate expired on 28 February"
          invalid
          label="Tax documents"
        ></li>
        <li slStepperStep description="IBAN and settlement currency" label="Bank details"></li>
        <li
          slStepperStep
          description="Checking sanctions lists"
          label="Compliance check"
          loading
        ></li>
        <li
          slStepperStep
          description="Closed by procurement"
          [disabled]="true"
          label="Contract"
        ></li>
        <li slStepperStep label="Activation"></li>
      </ol>
    </div>
  `,
})
export class StepperStatuses {}
