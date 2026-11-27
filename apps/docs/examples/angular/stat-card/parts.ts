import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlLink } from '@slotted/angular/link';
import { SlSparkline } from '@slotted/angular/sparkline';
import {
  SlStatCard,
  SlStatCardAction,
  SlStatCardComparison,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardPeriod,
  SlStatCardStatus,
  SlStatCardTrend,
  SlStatCardUnit,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-parts',
  imports: [
    SlBadge,
    SlLink,
    SlSparkline,
    SlStatCard,
    SlStatCardAction,
    SlStatCardComparison,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardPeriod,
    SlStatCardStatus,
    SlStatCardTrend,
    SlStatCardUnit,
    SlStatCardValue,
  ],
  template: `
    <div slStatCard [delta]="0.032">
      <div slStatCardHeader>
        <span slStatCardLabel>Fill rate</span>
        <span slStatCardStatus><span slBadge tone="success" variant="soft">Live</span></span>
        <span slStatCardAction><a slLink href="#fill-rate">Details</a></span>
      </div>
      <div slStatCardFigure>
        <span slStatCardValue>96.1<span slStatCardUnit>%</span></span>
        <span slStatCardDelta></span>
        <p slStatCardComparison>from 93.1% <span slStatCardPeriod>last week</span></p>
      </div>
      <div slStatCardTrend>
        <span slSparkline [data]="fillRate" label="Fill rate"></span>
      </div>
    </div>
  `,
})
export class StatCardParts {
  protected readonly fillRate = [92.8, 93.4, 93.1, 94, 94.6, 95.2, 96.1];
}
