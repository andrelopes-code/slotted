import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlStepper,
  SlStepperList,
  SlStepperNext,
  SlStepperPanel,
  SlStepperPrevious,
  SlStepperStep,
} from '@slotted/angular/stepper';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-stepper-panels',
  imports: [
    SlButton,
    SlInline,
    SlStepper,
    SlStepperList,
    SlStepperNext,
    SlStepperPanel,
    SlStepperPrevious,
    SlStepperStep,
    SlText,
  ],
  template: `
    <div slStepper autoComplete [messages]="{ label: 'New purchase order' }" orientation="vertical">
      <ol slStepperList>
        <li slStepperStep label="Supplier">
          <div slStepperPanel>
            <p slText size="sm">Harbor Freight Supply, net 30, euro invoicing.</p>
          </div>
        </li>
        <li slStepperStep label="Delivery">
          <div slStepperPanel>
            <p slText size="sm">Rotterdam hub, dock 4, window 08:00 to 12:00.</p>
          </div>
        </li>
        <li slStepperStep label="Confirmation">
          <div slStepperPanel>
            <p slText size="sm">120 pallets, 18,400 EUR. The order goes out when you confirm.</p>
          </div>
        </li>
      </ol>
      <div slInline [gap]="2">
        <button slButton slStepperPrevious type="button" variant="outline">Back</button>
        <button slButton slStepperNext type="button">Continue</button>
      </div>
    </div>
  `,
})
export class StepperPanels {}
