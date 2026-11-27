import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-weight',
  imports: [SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <span slText weight="regular">PO-3317 from Hanseatic Supply</span>
      <span slText weight="medium">PO-3318 from Baltic Freight</span>
      <span slText weight="semibold">PO-3319 from Nordic Packaging</span>
    </div>
  `,
})
export class TypographyWeight {}
