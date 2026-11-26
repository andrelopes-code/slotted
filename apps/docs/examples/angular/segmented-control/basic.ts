import { Component } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-basic',
  imports: [SlSegment, SlSegmentedControl],
  template: `
    <div slSegmentedControl aria-label="Revenue period" defaultValue="week">
      <label slSegment value="day">Day</label>
      <label slSegment value="week">Week</label>
      <label slSegment value="month">Month</label>
    </div>
  `,
})
export class SegmentedControlBasic {}
