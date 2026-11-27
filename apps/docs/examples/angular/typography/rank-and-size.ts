import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-rank-and-size',
  imports: [SlHeading, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <h2 slHeading size="xs" tone="muted" transform="uppercase" weight="medium">Fulfillment</h2>
        <h2 slHeading size="3xl">Outbound orders</h2>
      </div>
      <h2 slHeading size="md">Payment method</h2>
    </div>
  `,
})
export class TypographyRankAndSize {}
