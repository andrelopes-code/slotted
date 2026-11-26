import { Component, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlStepper, SlStepperList, SlStepperStep } from '@slotted/angular/stepper';
import { SlSwitch } from '@slotted/angular/switch';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-stepper-controlled',
  imports: [SlStack, SlStepper, SlStepperList, SlStepperStep, SlSwitch, SlText],
  template: `
    <div slStack [gap]="5">
      <span slSwitch [checked]="confirmed()" (checkedChange)="confirmed.set($event.value)">
        Delivery address confirmed
      </span>
      <div
        slStepper
        [messages]="{ label: 'Delivery' }"
        [step]="step()"
        (stepChange)="handleStepChange($event)"
      >
        <ol slStepperList>
          <li slStepperStep label="Address"></li>
          <li slStepperStep label="Carrier"></li>
          <li slStepperStep label="Time slot"></li>
        </ol>
      </div>
      <p slText size="sm" tone="muted">
        {{
          confirmed()
            ? 'Forward moves are allowed.'
            : 'Forward moves are refused until the address is confirmed.'
        }}
      </p>
    </div>
  `,
})
export class StepperControlled {
  protected readonly step = signal(0);
  protected readonly confirmed = signal(false);

  protected handleStepChange(request: { value: number; cancel: () => void }) {
    if (request.value > this.step() && !this.confirmed()) {
      request.cancel();
      return;
    }

    this.step.set(request.value);
  }
}
