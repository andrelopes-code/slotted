import { Component } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-segmented-control-sizes',
  imports: [SlSegment, SlSegmentedControl, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slSegmentedControl aria-label="Revenue period" defaultValue="week" size="sm">
        <label slSegment value="day">Day</label>
        <label slSegment value="week">Week</label>
        <label slSegment value="month">Month</label>
      </div>
      <div slSegmentedControl aria-label="Catalog layout" defaultValue="list" size="md">
        <label slSegment value="grid">Grid</label>
        <label slSegment value="list">List</label>
      </div>
      <div slSegmentedControl aria-label="Shipping speed" defaultValue="express" size="lg">
        <label slSegment value="standard">Standard</label>
        <label slSegment value="express">Express</label>
        <label slSegment value="overnight">Overnight</label>
      </div>
    </div>
  `,
})
export class SegmentedControlSizes {}
