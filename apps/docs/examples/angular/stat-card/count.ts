import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import {
  SlStatCard,
  SlStatCardComparison,
  SlStatCardFigure,
  SlStatCardHeader,
  SlStatCardLabel,
  SlStatCardPeriod,
  SlStatCardValue,
} from '@slotted/angular/stat-card';

@Component({
  selector: 'app-stat-card-count',
  imports: [
    SlButton,
    SlInline,
    SlStack,
    SlStatCard,
    SlStatCardComparison,
    SlStatCardFigure,
    SlStatCardHeader,
    SlStatCardLabel,
    SlStatCardPeriod,
    SlStatCardValue,
  ],
  template: `
    <div slStack [gap]="4">
      <div slStatCard>
        <div slStatCardHeader>
          <span slStatCardLabel>Revenue today</span>
        </div>
        <div slStatCardFigure>
          <span slStatCardValue [formatOptions]="usd" transition="count" [value]="revenue()"></span>
          <p slStatCardComparison>from $171,800 <span slStatCardPeriod>yesterday</span></p>
        </div>
      </div>

      <div slInline>
        <button slButton type="button" (click)="book()">Book an order</button>
      </div>
    </div>
  `,
})
export class StatCardCount {
  protected readonly revenue = signal(184200);
  protected readonly usd = {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  } as const;

  protected book(): void {
    this.revenue.update((current) => current + 2450);
  }
}
