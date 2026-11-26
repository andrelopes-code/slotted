import { Component, computed, signal } from '@angular/core';
import { SlRatingSummary } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rating-summary',
  imports: [SlRatingSummary, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <section
        slRatingSummary
        aria-label="Trail boots ratings"
        filterable
        [counts]="counts"
        [(selectedLevels)]="levels"
      ></section>
      <p slText size="sm" tone="muted">{{ shown() }}</p>
    </div>
  `,
})
export class RatingSummaryExample {
  protected readonly counts = [9, 18, 47, 158, 1052];
  protected readonly levels = signal<readonly number[]>([5]);
  protected readonly shown = computed(() =>
    this.levels().length === 0
      ? 'Showing all reviews.'
      : `Showing ${this.levels().join(', ')} star reviews.`,
  );
}
