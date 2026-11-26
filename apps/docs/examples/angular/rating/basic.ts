import { Component } from '@angular/core';
import { SlRating, SlRatingCaption } from '@slotted/angular/rating';

@Component({
  selector: 'app-rating-basic',
  imports: [SlRating, SlRatingCaption],
  template: `
    <div slRating aria-label="Delivery experience" [value]="4">
      <ng-template slRatingCaption let-value="value" let-preview="preview">{{
        words[preview ?? value ?? 0]
      }}</ng-template>
    </div>
  `,
})
export class RatingBasic {
  protected readonly words = ['No rating', 'Terrible', 'Poor', 'Fair', 'Good', 'Excellent'];
}
