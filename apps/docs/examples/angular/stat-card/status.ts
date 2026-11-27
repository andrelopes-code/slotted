import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import {
  SlStatCard,
  SlStatCardComparison,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardMessage,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-status',
  imports: [
    SlGrid,
    SlStatCard,
    SlStatCardComparison,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardMessage,
    SlStatCardValue,
  ],
  template: `
    <div slGrid [gap]="4" minItemWidth="xs">
      @for (card of cards; track card.status) {
        <div slStatCard [delta]="-0.003" goodWhen="down" [status]="card.status">
          <div slStatCardHeader>
            <span slStatCardLabel>{{ card.label }}</span>
          </div>
          <div slStatCardFigure>
            <span slStatCardValue [value]="card.value"></span>
            <span slStatCardDelta></span>
            <p slStatCardComparison>from 2.7% last week</p>
          </div>
          <p slStatCardMessage>{{ card.message }}</p>
        </div>
      }
    </div>
  `,
})
export class StatCardStatusExample {
  protected readonly cards = [
    { status: 'ready', label: 'Return rate', value: '2.4%', message: '' },
    {
      status: 'empty',
      label: 'Customer churn',
      value: '3.1%',
      message: 'No data for this period yet.',
    },
    {
      status: 'error',
      label: 'Carrier on-time rate',
      value: '94.0%',
      message: 'The carrier service did not answer.',
    },
  ] as const;
}
