import { Component } from '@angular/core';
import { SlGlyph } from '@slotted/angular/icon';
import { SlSegment, SlSegmentIcon, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-icon-only',
  imports: [SlGlyph, SlSegment, SlSegmentIcon, SlSegmentedControl],
  template: `
    <div slSegmentedControl aria-label="Order date" defaultValue="newest" size="sm">
      <label slSegment value="newest" aria-label="Newest first">
        <span slSegmentIcon><svg slGlyph name="arrow-down"></svg></span>
      </label>
      <label slSegment value="oldest" aria-label="Oldest first">
        <span slSegmentIcon><svg slGlyph name="arrow-up"></svg></span>
      </label>
    </div>
  `,
})
export class SegmentedControlIconOnly {}
