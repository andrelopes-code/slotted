import { Component } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-condense-vertical',
  imports: [SlSegment, SlSegmentedControl],
  template: `
    <div slSegmentedControl aria-label="Fulfilment stage" condense="vertical" defaultValue="pick">
      <label slSegment value="payment">Awaiting payment</label>
      <label slSegment value="pick">Ready to pick</label>
      <label slSegment value="packed">Packed for carrier</label>
      <label slSegment value="delivered">Delivered to customer</label>
    </div>
  `,
})
export class SegmentedControlCondenseVertical {}
