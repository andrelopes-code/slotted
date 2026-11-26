import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';

@Component({
  selector: 'app-stepper-navigation',
  imports: [SlStack, SlStepper, SlStepperList, SlStepperStep],
  template: `
    <div slStack [gap]="8">
      <div slStepper [defaultStep]="1" [messages]="{ label: 'Quote, button' }" navigation="button">
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Quote"></li>
          <li slStepperStep label="Order"></li>
          <li slStepperStep label="Invoice"></li>
        </ol>
      </div>
      <div slStepper [defaultStep]="1" [messages]="{ label: 'Checkout, link' }" navigation="link">
        <ol slStepperList>
          <li slStepperStep [complete]="true" href="#cart" label="Cart"></li>
          <li slStepperStep href="#shipping" label="Shipping"></li>
          <li slStepperStep href="#payment" label="Payment"></li>
        </ol>
      </div>
      <div slStepper [defaultStep]="2" [messages]="{ label: 'Shipment, none' }" navigation="none">
        <ol slStepperList>
          <li slStepperStep [complete]="true" label="Order placed"></li>
          <li slStepperStep [complete]="true" label="Packed"></li>
          <li slStepperStep label="Shipped"></li>
          <li slStepperStep label="Delivered"></li>
        </ol>
      </div>
    </div>
  `,
})
export class StepperNavigation {}
