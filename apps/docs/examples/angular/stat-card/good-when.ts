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
  selector: 'app-stat-card-good-when',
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
    <div slGrid [columns]="2" [gap]="4">
      @for (card of cards; track card.label) {
        <div slStatCard [delta]="card.delta" [goodWhen]="card.goodWhen">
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
export class StatCardGoodWhen {
  protected readonly cards = [
    { label: 'Fill rate', value: '96.1%', delta: 0.032, goodWhen: 'up', note: 'Higher is better' },
    { label: 'Stockouts', value: '38', delta: -0.18, goodWhen: 'down', note: 'Lower is better' },
    {
      label: 'Lead time',
      value: '5.2 days',
      delta: 0.18,
      goodWhen: 'down',
      note: 'Lower is better',
    },
    {
      label: 'Open orders',
      value: '1,510',
      delta: -0.061,
      goodWhen: 'up',
      note: 'Higher is better',
    },
    { label: 'Pick accuracy', value: '99.2%', delta: 0, goodWhen: 'up', note: 'Higher is better' },
    {
      label: 'Purchase orders',
      value: '212',
      delta: 0.094,
      goodWhen: 'none',
      note: 'No preferred way',
    },
  ] as const;
}
