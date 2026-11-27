import { Component } from '@angular/core';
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
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-stat-card-layout',
  imports: [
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
    SlText,
  ],
  template: `
    <div slStack [gap]="6">
      @for (layout of layouts; track layout) {
        <div slStack [gap]="3">
          <p slText size="sm" tone="muted">layout: {{ layout }}</p>

          <div slStatCard [delta]="0.124" [layout]="layout">
            <div slStatCardHeader>
              <span slStatCardLabel>Open orders</span>
            </div>
            <div slStatCardFigure>
              <span slStatCardValue [value]="1510"></span>
              <span slStatCardDelta></span>
              <p slStatCardComparison>from 1,343 <span slStatCardPeriod>last week</span></p>
            </div>
            <div slStatCardTrend>
              <span slSparkline [data]="openOrders" label="Open orders"></span>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class StatCardLayout {
  protected readonly layouts = ['inline', 'stacked'] as const;
  protected readonly openOrders = [1290, 1312, 1301, 1340, 1388, 1427, 1451, 1510];
}
