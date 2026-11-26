import { Component } from '@angular/core';
import { provideRating, SlRating } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-rating-provider',
  imports: [SlRating, SlStack],
  providers: [provideRating({ clearable: false, max: 10, size: 'lg', tone: 'info' })],
  template: `
    <div slStack [gap]="4">
      <div slRating aria-label="Likelihood to reorder" [value]="8"></div>
      <div slRating aria-label="Carrier punctuality" tone="danger" [max]="5" [value]="2"></div>
    </div>
  `,
})
export class RatingProvider {}
