import { Component } from '@angular/core';
import { SlRating, SlRatingCaption } from '@slotted/angular/rating';

@Component({
  selector: 'app-rating-half',
  imports: [SlRating, SlRatingCaption],
  template: `
    <div slRating aria-label="Packaging condition" [step]="0.5" [value]="3.5">
      <ng-template slRatingCaption let-value="value" let-preview="preview">{{
        preview ?? value ?? 'No rating'
      }}</ng-template>
    </div>
  `,
})
export class RatingHalf {}
