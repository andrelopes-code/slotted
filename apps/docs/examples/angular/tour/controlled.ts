import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import {
  SlTour,
  type TourOpenRequest,
  type TourStep,
  type TourStepRequest,
} from '@slotted/angular/tour';
import { SlText } from '@slotted/angular/typography';

const STEPS: TourStep[] = [
  {
    id: 'search',
    target: '#tour-controlled-search',
    title: 'Find any order',
    description: 'Search by order number, customer or tracking number.',
  },
  {
    id: 'filters',
    target: '#tour-controlled-filters',
    title: 'Turn the filter on',
    description: 'Next stays here until the filter is on.',
    interactive: true,
  },
  {
    id: 'export',
    target: '#tour-controlled-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

@Component({
  selector: 'app-tour-controlled',
  imports: [SlButton, SlInline, SlStack, SlSwitch, SlText, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline align="center" [gap]="3">
        <button slButton id="tour-controlled-search" tone="secondary" variant="outline">
          Search
        </button>
        <div id="tour-controlled-filters">
          <span slSwitch [checked]="filtered()" (checkedChange)="filtered.set($event.value)">
            Open orders only
          </span>
        </div>
        <button slButton id="tour-controlled-export" tone="secondary" variant="outline">
          Export
        </button>
      </div>
      <div slInline [gap]="3">
        <button slButton (click)="start()">Start tour</button>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm">Current step: {{ step() ?? 'none' }}</span>
        <span slText size="sm">Last outcome: {{ outcome() }}</span>
      </div>
      <sl-tour
        [steps]="steps"
        [(open)]="open"
        [(step)]="step"
        (openChangeRequest)="handleOpenRequest($event)"
        (stepChangeRequest)="handleStepRequest($event)"
      />
    </div>
  `,
})
export class TourControlled {
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
  protected readonly step = signal<string | null>('search');
  protected readonly filtered = signal(false);
  protected readonly outcome = signal('none yet');

  protected start() {
    this.step.set('search');
    this.open.set(true);
  }

  protected handleOpenRequest(request: TourOpenRequest) {
    if (!request.value) this.outcome.set(request.outcome ?? 'none');
  }

  protected handleStepRequest(request: TourStepRequest) {
    if (this.step() === 'filters' && request.value === 'export' && !this.filtered()) {
      request.cancel();
    }
  }
}
