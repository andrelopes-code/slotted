import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlRating } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-rating-field',
  imports: [SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlRating, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField required>
        <label slFieldLabel>Delivery experience</label>
        <div slRating [value]="4"></div>
        <span slFieldDescription>From one star, poor, to five, excellent.</span>
      </div>
      <div slField invalid required size="sm">
        <label slFieldLabel>Packaging condition</label>
        <div slRating></div>
        <span slFieldError>Choose a rating before sending the review.</span>
      </div>
    </div>
  `,
})
export class RatingField {}
