import { Component } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-segmented-control-keyboard',
  imports: [SlSegment, SlSegmentedControl, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Nothing chosen: Tab lands on Standard.</p>
        <div slSegmentedControl aria-label="Shipping method, none chosen">
          <label slSegment value="standard">Standard</label>
          <label slSegment value="express">Express</label>
          <label slSegment value="overnight">Overnight</label>
        </div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Express chosen: Tab lands on Express.</p>
        <div slSegmentedControl aria-label="Shipping method, express chosen" defaultValue="express">
          <label slSegment value="standard">Standard</label>
          <label slSegment value="express">Express</label>
          <label slSegment value="overnight">Overnight</label>
        </div>
      </div>
    </div>
  `,
})
export class SegmentedControlKeyboard {}
