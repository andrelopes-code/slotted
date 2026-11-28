import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTour,
  SlTourCard,
  SlTourClose,
  SlTourContent,
  SlTourDescription,
  SlTourFooter,
  SlTourHeader,
  SlTourNext,
  SlTourPrev,
  SlTourProgress,
  SlTourTitle,
  type TourStep,
} from '@slotted/angular/tour';
import { SlText } from '@slotted/angular/typography';

const STEPS: TourStep[] = [
  {
    id: 'filters',
    target: '#tour-composition-filters',
    title: 'Narrow it down',
    description: 'Filter by region, carrier or date range.',
  },
  {
    id: 'export',
    target: '#tour-composition-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
  {
    id: 'share',
    target: '#tour-composition-share',
    title: 'Share with your team',
    description: 'Send a report to a colleague or a shared inbox.',
  },
];

@Component({
  selector: 'app-tour-composition',
  imports: [
    SlButton,
    SlInline,
    SlStack,
    SlText,
    SlTour,
    SlTourCard,
    SlTourClose,
    SlTourContent,
    SlTourDescription,
    SlTourFooter,
    SlTourHeader,
    SlTourNext,
    SlTourPrev,
    SlTourProgress,
    SlTourTitle,
  ],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-composition-filters" tone="secondary" variant="outline">
          Filters
        </button>
        <button slButton id="tour-composition-export" tone="secondary" variant="outline">
          Export
        </button>
        <button slButton id="tour-composition-share" tone="secondary" variant="outline">
          Share
        </button>
      </div>
      <div slInline align="center" [gap]="3">
        <button slButton (click)="open.set(true)">Start tour</button>
        @if (guide()) {
          <span slText size="sm">The reports guide opened.</span>
        }
      </div>
      <sl-tour #tour="slTour" [steps]="steps" [(open)]="open">
        <ng-template slTourCard>
          <div slTourContent>
            <div slTourHeader>
              <p slTourProgress></p>
              <button slTourClose></button>
            </div>
            <h3 slTourTitle></h3>
            <p slTourDescription></p>
            <div slTourFooter>
              <span aria-hidden="true">{{ dots(tour.position(), tour.total()) }}</span>
              <button slButton size="sm" tone="secondary" variant="ghost" (click)="guide.set(true)">
                Read the guide
              </button>
              <button slButton size="sm" slTourPrev tone="secondary" variant="outline">
                {{ tour.t('prev') }}
              </button>
              <button slButton size="sm" slTourNext tone="accent">
                {{ tour.t(tour.last() ? 'done' : 'next') }}
              </button>
            </div>
          </div>
        </ng-template>
      </sl-tour>
    </div>
  `,
})
export class TourComposition {
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
  protected readonly guide = signal(false);

  protected dots(position: number, total: number) {
    return '●'.repeat(position) + '○'.repeat(total - position);
  }
}
