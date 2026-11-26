import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRating } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rating-sizes',
  imports: [SlInline, SlRating, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline align="center" [gap]="3">
        <div slRating aria-label="Order accuracy, small" size="sm" [value]="2"></div>
        <span slText size="sm" tone="muted">sm</span>
      </div>
      <div slInline align="center" [gap]="3">
        <div slRating aria-label="Order accuracy, medium" size="md" [value]="3"></div>
        <span slText size="sm" tone="muted">md</span>
      </div>
      <div slInline align="center" [gap]="3">
        <div slRating aria-label="Order accuracy, large" size="lg" [value]="4"></div>
        <span slText size="sm" tone="muted">lg</span>
      </div>
    </div>
  `,
})
export class RatingSizes {}
