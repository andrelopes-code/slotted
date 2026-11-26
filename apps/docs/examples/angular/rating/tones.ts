import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlRatingDisplay } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rating-tones',
  imports: [SlInline, SlRatingDisplay, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline align="center" [gap]="3">
        <div slRatingDisplay tone="accent" [value]="4.6"></div>
        <span slText size="sm" tone="muted">accent</span>
      </div>
      <div slInline align="center" [gap]="3">
        <div slRatingDisplay tone="info" [value]="4.2"></div>
        <span slText size="sm" tone="muted">info</span>
      </div>
      <div slInline align="center" [gap]="3">
        <div slRatingDisplay tone="success" [value]="3.8"></div>
        <span slText size="sm" tone="muted">success</span>
      </div>
      <div slInline align="center" [gap]="3">
        <div slRatingDisplay tone="warning" [value]="3.5"></div>
        <span slText size="sm" tone="muted">warning</span>
      </div>
      <div slInline align="center" [gap]="3">
        <div slRatingDisplay tone="danger" [value]="2.25"></div>
        <span slText size="sm" tone="muted">danger</span>
      </div>
    </div>
  `,
})
export class RatingTones {}
