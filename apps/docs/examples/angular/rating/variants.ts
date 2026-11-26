import { Component } from '@angular/core';
import { SlRatingDisplay } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-rating-variants',
  imports: [SlRatingDisplay, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slRatingDisplay [count]="1284" [value]="4.6"></div>
      <div slRatingDisplay variant="compact" size="sm" [count]="1284" [value]="4.6"></div>
      <div
        slRatingDisplay
        variant="histogram"
        [count]="8"
        [distribution]="[3, 0, 1, 0, 4]"
        [value]="3.25"
      ></div>
    </div>
  `,
})
export class RatingVariants {}
