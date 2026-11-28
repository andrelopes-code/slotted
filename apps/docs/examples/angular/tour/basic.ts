import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, type TourStep } from '@slotted/angular/tour';

const STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Reports',
    description: 'Three stops, about a minute.',
  },
  {
    id: 'filters',
    target: '#tour-basic-filters',
    title: 'Narrow it down',
    description: 'Filter by region, carrier or date range.',
  },
  {
    id: 'share',
    target: '#tour-basic-share',
    title: 'Share with your team',
    description: 'Send a report to a colleague or a shared inbox.',
  },
  {
    id: 'export',
    target: '#tour-basic-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

@Component({
  selector: 'app-tour-basic',
  imports: [SlButton, SlInline, SlStack, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-basic-filters" tone="secondary" variant="outline">Filters</button>
        <button slButton id="tour-basic-share" tone="secondary" variant="outline">Share</button>
        <button slButton id="tour-basic-export" tone="secondary" variant="outline">Export</button>
      </div>
      <div slInline [gap]="3">
        <button slButton (click)="open.set(true)">Start tour</button>
      </div>
      <sl-tour [steps]="steps" [(open)]="open" />
    </div>
  `,
})
export class TourBasic {
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
}
