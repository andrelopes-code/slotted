import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, SlTourStep, type TourStep } from '@slotted/angular/tour';

const STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Shipments',
    description: 'Follow every order from the pick list to the carrier. Two stops, under a minute.',
    messages: { next: 'Start tour', skip: 'Not now' },
  },
  {
    id: 'carrier',
    target: '#tour-centered-carrier',
    title: 'Choose a carrier',
    description: 'Rates update as the parcel weight changes.',
  },
  {
    id: 'label',
    target: '#tour-centered-label',
    title: 'Print the label',
    description: 'The label carries the tracking number and the pick list reference.',
    messages: { done: 'Got it' },
  },
];

@Component({
  selector: 'app-tour-centered',
  imports: [SlButton, SlInline, SlStack, SlTour, SlTourStep],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-centered-carrier" tone="secondary" variant="outline">
          Carrier
        </button>
        <button slButton id="tour-centered-label" tone="secondary" variant="outline">
          Print label
        </button>
      </div>
      <div slInline [gap]="3">
        <button slButton (click)="open.set(true)">Start tour</button>
      </div>
      <sl-tour [steps]="steps" [(open)]="open">
        <ng-template slTourStep="welcome" slTourStepSlot="media">
          <svg aria-hidden="true" height="96" viewBox="0 0 320 96" width="100%">
            <rect fill="currentColor" height="96" opacity="0.08" width="320" />
            <rect fill="currentColor" height="36" opacity="0.35" width="40" x="60" y="48" />
            <rect fill="currentColor" height="56" opacity="0.5" width="40" x="120" y="28" />
            <rect fill="currentColor" height="44" opacity="0.35" width="40" x="180" y="40" />
            <rect fill="currentColor" height="68" opacity="0.65" width="40" x="240" y="16" />
          </svg>
        </ng-template>
      </sl-tour>
    </div>
  `,
})
export class TourCentered {
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
}
