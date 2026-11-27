import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import {
  SlStatCard,
  SlStatCardComparison,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-attention',
  imports: [
    SlGrid,
    SlStatCard,
    SlStatCardComparison,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardValue,
  ],
  template: `
    <div slGrid [gap]="4" minItemWidth="xs">
      @for (card of cards; track card.label) {
        <div slStatCard [attention]="card.attention" [delta]="card.delta" goodWhen="down">
          <div slStatCardHeader>
            <span slStatCardLabel>{{ card.label }}</span>
          </div>
          <div slStatCardFigure>
            <span slStatCardValue [value]="card.value"></span>
            <span slStatCardDelta></span>
            <p slStatCardComparison>{{ card.note }}</p>
          </div>
        </div>
      }
    </div>
  `,
})
export class StatCardAttention {
  protected readonly cards = [
    {
      label: 'Pick backlog',
      value: 412,
      delta: 0.05,
      note: 'Warning above 400 lines',
      attention: 'warning',
    },
    {
      label: 'Dock-to-stock hours',
      value: 31,
      delta: 0.12,
      note: 'Danger above 24 hours',
      attention: 'danger',
    },
  ] as const;
}
