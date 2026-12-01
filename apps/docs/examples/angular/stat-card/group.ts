import { Component } from '@angular/core';
import {
  SlStatCard,
  SlStatCardComparison,
  SlStatCardDelta,
  SlStatCardFigure,
  SlStatCardGroup,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-group',
  imports: [
    SlStatCard,
    SlStatCardComparison,
    SlStatCardDelta,
    SlStatCardFigure,
    SlStatCardGroup,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardValue,
  ],
  template: `
    <div slStatCardGroup>
      @for (figure of figures; track figure.label) {
        <div
          slStatCard
          size="sm"
          goodWhen="down"
          [attention]="figure.attention"
          [delta]="figure.delta"
        >
          <div slStatCardHeader>
            <span slStatCardLabel>{{ figure.label }}</span>
          </div>
          <div slStatCardFigure>
            <span slStatCardValue [value]="figure.value"></span>
            @if (figure.delta !== undefined) {
              <span slStatCardDelta></span>
            }
            <p slStatCardComparison>{{ figure.note }}</p>
          </div>
        </div>
      }
    </div>
  `,
})
export class StatCardGroupExample {
  readonly figures = [
    { label: 'Open balance', value: 38000, note: 'Of a total line of $38,000.00' },
    {
      label: 'Overdue',
      value: 4120,
      note: 'Three invoices past 30 days',
      delta: 0.12,
      attention: 'danger' as const,
    },
    { label: 'Paid this month', value: 12900, note: 'Eleven invoices', delta: -0.04 },
  ];
}
