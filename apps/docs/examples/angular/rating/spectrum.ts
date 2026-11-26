import { Component } from '@angular/core';
import { SlRatingSummary } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-rating-spectrum',
  imports: [SlRatingSummary, SlStack],
  template: `
    <div slStack [gap]="6">
      <section
        slRatingSummary
        variant="spectrum"
        aria-label="Trail boots ratings"
        [counts]="[9, 18, 47, 158, 1052]"
      ></section>
      <section
        slRatingSummary
        variant="spectrum"
        aria-label="Camp stove ratings"
        [counts]="[40, 12, 10, 14, 60]"
      ></section>
      <section
        slRatingSummary
        variant="spectrum"
        aria-label="Rain jacket ratings"
        [counts]="[0, 1, 2, 4, 5]"
      ></section>
    </div>
  `,
})
export class RatingSpectrum {}
