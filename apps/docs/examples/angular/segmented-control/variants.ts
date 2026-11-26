import { Component } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-segmented-control-variants',
  imports: [SlSegment, SlSegmentedControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slSegmentedControl aria-label="Sales period" defaultValue="quarter" variant="track">
        <label slSegment value="month">Month</label>
        <label slSegment value="quarter">Quarter</label>
        <label slSegment value="year">Year</label>
      </div>
      <div slSegmentedControl aria-label="Order status" defaultValue="open" variant="underline">
        <label slSegment value="all">All</label>
        <label slSegment value="open">Open</label>
        <label slSegment value="shipped">Shipped</label>
        <label slSegment value="delayed">Delayed</label>
      </div>
    </div>
  `,
})
export class SegmentedControlVariants {}
