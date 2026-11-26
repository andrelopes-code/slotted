import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-placement',
  imports: [SlStack, SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div slStack [gap]="8">
      <div
        slStepper
        [defaultStep]="2"
        [messages]="{ label: 'Purchase, label at the end' }"
        labelPlacement="end"
      >
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Requisition"></li>
          <li slStepperStep [complete]="true" label="Approval"></li>
          <li slStepperStep label="Purchase order"></li>
          <li slStepperStep label="Goods receipt"></li>
          <li slStepperStep label="Payment"></li>
        </ol>
      </div>
      <div
        slStepper
        [defaultStep]="2"
        [messages]="{ label: 'Purchase, label at the bottom' }"
        labelPlacement="bottom"
      >
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Requisition"></li>
          <li slStepperStep [complete]="true" label="Approval"></li>
          <li slStepperStep label="Purchase order"></li>
          <li slStepperStep label="Goods receipt"></li>
          <li slStepperStep label="Payment"></li>
        </ol>
      </div>
    </div>
  `,
})
export class StepperPlacement {}
