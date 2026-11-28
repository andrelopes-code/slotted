import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, type TourLayout, type TourSize, type TourStep } from '@slotted/angular/tour';

interface Choice {
  label: string;
  layout: TourLayout;
  size: TourSize;
}

const CHOICES: Choice[] = [
  { label: 'Small', layout: 'auto', size: 'sm' },
  { label: 'Medium', layout: 'auto', size: 'md' },
  { label: 'Large', layout: 'auto', size: 'lg' },
  { label: 'Compact layout', layout: 'compact', size: 'md' },
];

const STEPS: TourStep[] = [
  {
    id: 'stock',
    target: '#tour-sizes-stock',
    side: 'inline-end',
    title: 'Stock level',
    description: 'Units on hand across the Rotterdam and Antwerp warehouses.',
  },
  {
    id: 'reorder',
    target: '#tour-sizes-stock',
    side: 'inline-end',
    title: 'Reorder point',
    description: 'A product below its reorder point appears in the purchasing queue.',
  },
];

@Component({
  selector: 'app-tour-sizes',
  imports: [SlButton, SlInline, SlStack, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-sizes-stock" tone="secondary" variant="outline">
          Stock level
        </button>
      </div>
      <div slInline [gap]="3">
        @for (item of choices; track item.label) {
          <button slButton (click)="start(item)">{{ item.label }}</button>
        }
      </div>
      <sl-tour [layout]="choice().layout" [size]="choice().size" [steps]="steps" [(open)]="open" />
    </div>
  `,
})
export class TourSizes {
  protected readonly choices = CHOICES;
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
  protected readonly choice = signal<Choice>(CHOICES[1] as Choice);

  protected start(next: Choice) {
    this.choice.set(next);
    this.open.set(true);
  }
}
