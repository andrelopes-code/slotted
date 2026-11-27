import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-basic',
  imports: [SlHeading, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <h2 slHeading>Weekly fulfillment report</h2>
      <p slText tone="muted" wrap="pretty">
        Northwind shipped 1,284 orders between March 2 and March 8, 96% of them on the promised
        date.
      </p>
    </div>
  `,
})
export class TypographyBasic {}
