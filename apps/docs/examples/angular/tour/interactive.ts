import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, type TourStep } from '@slotted/angular/tour';
import { SlText } from '@slotted/angular/typography';

const STEPS: TourStep[] = [
  {
    id: 'create',
    target: '#tour-interactive-new',
    title: 'Create your first report',
    description: 'Press New report. The tour continues once it is created.',
    interactive: true,
    advanceOn: 'click',
  },
  {
    id: 'listed',
    target: '#tour-interactive-count',
    title: 'It is on the list',
    description: 'Every saved report appears here and in the reports menu.',
  },
];

@Component({
  selector: 'app-tour-interactive',
  imports: [SlButton, SlInline, SlStack, SlText, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline align="center" [gap]="3">
        <button slButton id="tour-interactive-new" (click)="count.set(count() + 1)">
          New report
        </button>
        <span slText id="tour-interactive-count" size="sm">Saved reports: {{ count() }}</span>
      </div>
      <div slInline [gap]="3">
        <button slButton tone="secondary" variant="outline" (click)="open.set(true)">
          Start tour
        </button>
      </div>
      <sl-tour [steps]="steps" [(open)]="open" />
    </div>
  `,
})
export class TourInteractive {
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
  protected readonly count = signal(2);
}
