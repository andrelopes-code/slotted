import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlGrid } from '@slotted/angular/grid';
import { SlInline } from '@slotted/angular/inline';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import {
  SlStatCard,
  SlStatCardComparison,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardPeriod,
  SlStatCardTrend,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-loading',
  imports: [
    SlButton,
    SlGrid,
    SlInline,
    SlSparkline,
    SlStack,
    SlStatCard,
    SlStatCardComparison,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardPeriod,
    SlStatCardTrend,
    SlStatCardValue,
  ],
  template: `
    <div slStack [gap]="4">
      <div slInline>
        <button slButton type="button" (click)="toggle()">
          {{ loading() ? 'Show values' : 'Show loading' }}
        </button>
      </div>

      <div slGrid [gap]="4" minItemWidth="xs">
        @for (card of cards; track card.label) {
          <div slStatCard [delta]="card.delta" [loading]="loading()">
            <div slStatCardHeader>
              <span slStatCardLabel>{{ card.label }}</span>
            </div>
            <div slStatCardFigure>
              <span slStatCardValue [value]="card.value"></span>
              <span slStatCardDelta></span>
              <p slStatCardComparison>from last week <span slStatCardPeriod>Mon to Sun</span></p>
            </div>
            <div slStatCardTrend>
              <span slSparkline [data]="card.data" [label]="card.label"></span>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class StatCardLoading {
  protected readonly loading = signal(true);
  protected readonly cards = [
    { label: 'Open orders', value: 1510, delta: 0.124, data: [1290, 1312, 1301, 1340, 1427, 1510] },
    {
      label: 'Orders shipped',
      value: 1284,
      delta: 0.041,
      data: [1180, 1204, 1196, 1240, 1262, 1284],
    },
  ] as const;

  protected toggle(): void {
    this.loading.update((current) => !current);
  }
}
