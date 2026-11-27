import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import {
  SlStatCard,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-fill',
  imports: [
    SlGrid,
    SlStatCard,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardValue,
  ],
  template: `
    <div slGrid [columns]="2" [gap]="4">
      @for (card of cards; track card.fill) {
        <div
          slStatCard
          [delta]="card.delta"
          [fill]="card.fill"
          [goodWhen]="card.label === 'Return rate' ? 'down' : 'up'"
        >
          <div slStatCardHeader>
            <span slStatCardLabel>{{ card.label }}</span>
          </div>
          <div slStatCardFigure>
            <span slStatCardValue [value]="card.value"></span>
            <span slStatCardDelta></span>
          </div>
        </div>
      }
    </div>
  `,
})
export class StatCardFill {
  protected readonly cards = [
    { fill: 'outline', label: 'Open orders', value: '1,510', delta: 0.124 },
    { fill: 'elevated', label: 'Orders shipped', value: '1,284', delta: 0.041 },
    { fill: 'subtle', label: 'Pick accuracy', value: '99.2%', delta: 0.003 },
    { fill: 'plain', label: 'Return rate', value: '2.4%', delta: -0.003 },
  ] as const;
}
