import { Component } from '@angular/core';
import {
  SlStatCard,
  SlStatCardComparison,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardPeriod,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-basic',
  imports: [
    SlStatCard,
    SlStatCardComparison,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardPeriod,
    SlStatCardValue,
  ],
  template: `
    <div slStatCard [delta]="0.124">
      <div slStatCardHeader>
        <span slStatCardLabel>Open orders</span>
      </div>
      <div slStatCardFigure>
        <span slStatCardValue [value]="1510"></span>
        <span slStatCardDelta></span>
        <p slStatCardComparison>from 1,343 <span slStatCardPeriod>last week</span></p>
      </div>
    </div>
  `,
})
export class StatCardBasic {}
