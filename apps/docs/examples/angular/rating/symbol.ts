import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlRating, SlRatingSymbol } from '@slotted/angular/rating';

@Component({
  selector: 'app-rating-symbol',
  imports: [SlGlyph, SlIcon, SlRating, SlRatingSymbol],
  template: `
    <div slRating aria-label="Warehouse cleanliness" tone="success" [value]="3">
      <ng-template slRatingSymbol>
        <span slIcon><svg slGlyph name="circle"></svg></span>
      </ng-template>
    </div>
  `,
})
export class RatingSymbol {}
