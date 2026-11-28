import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, type TourStep } from '@slotted/angular/tour';

const STEPS: TourStep[] = [
  {
    id: 'filters',
    target: '#tour-handle-filters',
    title: 'Narrow it down',
    description: 'Filter by region, carrier or date range.',
  },
  {
    id: 'share',
    target: '#tour-handle-share',
    title: 'Share with your team',
    description: 'Send a report to a colleague or a shared inbox.',
  },
  {
    id: 'export',
    target: '#tour-handle-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

@Component({
  selector: 'app-tour-handle',
  imports: [SlButton, SlInline, SlStack, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-handle-filters" tone="secondary" variant="outline">
          Filters
        </button>
        <button slButton id="tour-handle-share" tone="secondary" variant="outline">Share</button>
        <button slButton id="tour-handle-export" tone="secondary" variant="outline">Export</button>
      </div>
      <div slInline [gap]="3">
        <button slButton (click)="tour.start()">Start tour</button>
        <button slButton tone="secondary" variant="outline" (click)="tour.start('export')">
          Show the export step
        </button>
      </div>
      <sl-tour #tour="slTour" [steps]="steps" />
    </div>
  `,
})
export class TourHandleExample {
  protected readonly steps = STEPS;
}
