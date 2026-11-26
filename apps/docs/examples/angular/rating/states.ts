import { Component } from '@angular/core';
import { SlRating, SlRatingCaption } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-rating-states',
  imports: [SlRating, SlRatingCaption, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slRating aria-label="Rating from the last audit" readOnly [value]="4">
        <span slRatingCaption>Read-only</span>
      </div>
      <div slRating aria-label="Closed review" disabled [value]="2">
        <span slRatingCaption>Disabled</span>
      </div>
      <div slRating aria-label="Supplier rating" invalid required>
        <span slRatingCaption>Invalid and required</span>
      </div>
    </div>
  `,
})
export class RatingStates {}
