import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import {
  SlStatCard,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardUnit,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-format',
  imports: [
    SlGrid,
    SlStatCard,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardUnit,
    SlStatCardValue,
  ],
  template: `
    <div slGrid [columns]="2" [gap]="4">
      <div slStatCard [delta]="0.087">
        <div slStatCardHeader>
          <span slStatCardLabel>Revenue</span>
        </div>
        <div slStatCardFigure>
          <span slStatCardValue [formatOptions]="compactUsd" [value]="1234567"></span>
          <span slStatCardDelta></span>
        </div>
      </div>

      <div slStatCard [delta]="0.021">
        <div slStatCardHeader>
          <span slStatCardLabel>Average order value</span>
        </div>
        <div slStatCardFigure>
          <span slStatCardValue emphasis="whole" [formatOptions]="usd" [value]="128.45"></span>
          <span slStatCardDelta></span>
        </div>
      </div>

      <div slStatCard [delta]="0.032" locale="de-DE">
        <div slStatCardHeader>
          <span slStatCardLabel>Revenue, Hamburg</span>
        </div>
        <div slStatCardFigure>
          <span slStatCardValue [formatOptions]="eur" [value]="48210.5"></span>
          <span slStatCardDelta></span>
        </div>
      </div>

      <div slStatCard goodWhen="down">
        <div slStatCardHeader>
          <span slStatCardLabel>Average lead time</span>
        </div>
        <div slStatCardFigure>
          <span slStatCardValue>5.2<span slStatCardUnit>days</span></span>
          <span slStatCardDelta format="decimal" [value]="-0.3"></span>
        </div>
      </div>
    </div>
  `,
})
export class StatCardFormat {
  protected readonly compactUsd = {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
  } as const;
  protected readonly usd = { style: 'currency', currency: 'USD' } as const;
  protected readonly eur = { style: 'currency', currency: 'EUR' } as const;
}
