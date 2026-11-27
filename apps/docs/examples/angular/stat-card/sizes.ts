import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import {
  SlStatCard,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-sizes',
  imports: [
    SlStack,
    SlStatCard,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardValue,
  ],
  template: `
    <div slStack [gap]="4">
      @for (card of cards; track card.size) {
        <div slStatCard [delta]="card.delta" [size]="card.size">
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
export class StatCardSizes {
  protected readonly cards = [
    { size: 'sm', label: 'Pick accuracy', value: '99.2%', delta: 0.003 },
    { size: 'md', label: 'Orders shipped', value: '1,284', delta: 0.041 },
    { size: 'lg', label: 'Revenue', value: '$48,210', delta: 0.087 },
  ] as const;
}
