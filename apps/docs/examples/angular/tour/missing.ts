import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, type TourMissing, type TourStep } from '@slotted/angular/tour';
import { SlText } from '@slotted/angular/typography';

const STEPS: TourStep[] = [
  {
    id: 'search',
    target: '#tour-missing-search',
    title: 'Find any order',
    description: 'Search by order number, customer or tracking number.',
  },
  {
    id: 'warehouse',
    target: '#tour-missing-warehouse',
    title: 'Switch warehouse',
    description: 'The warehouse list is in the sidebar. Expand it to move between sites.',
  },
  {
    id: 'export',
    target: '#tour-missing-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

@Component({
  selector: 'app-tour-missing-target',
  imports: [SlButton, SlInline, SlStack, SlText, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-missing-search" tone="secondary" variant="outline">Search</button>
        <button slButton id="tour-missing-export" tone="secondary" variant="outline">Export</button>
      </div>
      <span slText size="sm" tone="muted">
        The sidebar is collapsed, so the warehouse list is not on the page.
      </span>
      <div slInline [gap]="3">
        <button slButton (click)="start('center')">Center the step</button>
        <button slButton tone="secondary" variant="outline" (click)="start('skip')">
          Skip the step
        </button>
      </div>
      <sl-tour [missing]="missing()" [steps]="steps" [(open)]="open" />
    </div>
  `,
})
export class TourMissingTarget {
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
  protected readonly missing = signal<TourMissing>('center');

  protected start(next: TourMissing) {
    this.missing.set(next);
    this.open.set(true);
  }
}
