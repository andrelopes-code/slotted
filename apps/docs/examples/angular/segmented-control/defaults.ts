import { Component } from '@angular/core';
import {
  provideSegmentedControlDefaults,
  SlSegment,
  SlSegmentedControl,
} from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-segmented-control-defaults',
  imports: [SlSegment, SlSegmentedControl, SlStack],
  providers: [provideSegmentedControlDefaults({ fullWidth: true, size: 'sm' })],
  template: `
    <div slStack [gap]="4">
      <div slSegmentedControl aria-label="Report period" defaultValue="month">
        <label slSegment value="week">Week</label>
        <label slSegment value="month">Month</label>
        <label slSegment value="quarter">Quarter</label>
      </div>
      <div slSegmentedControl aria-label="Compare against" defaultValue="last-year">
        <label slSegment value="last-period">Last period</label>
        <label slSegment value="last-year">Last year</label>
      </div>
      <div
        slSegmentedControl
        aria-label="Chart type"
        defaultValue="bars"
        [fullWidth]="false"
        size="md"
      >
        <label slSegment value="bars">Bars</label>
        <label slSegment value="lines">Lines</label>
      </div>
    </div>
  `,
})
export class SegmentedControlDefaults {}
