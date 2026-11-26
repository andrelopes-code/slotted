import { Component } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-orientation',
  imports: [SlSegment, SlSegmentedControl],
  template: `
    <div slSegmentedControl aria-label="Payment terms" defaultValue="net-30" orientation="vertical">
      <label slSegment value="net-15">Net 15</label>
      <label slSegment value="net-30">Net 30</label>
      <label slSegment value="net-60">Net 60</label>
    </div>
  `,
})
export class SegmentedControlOrientation {}
