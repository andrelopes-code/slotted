import { Component } from '@angular/core';
import { SlGlyph } from '@slotted/angular/icon';
import { SlSegment, SlSegmentIcon, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-condense',
  imports: [SlGlyph, SlSegment, SlSegmentIcon, SlSegmentedControl],
  template: `
    <div slSegmentedControl aria-label="Records" condense="icons" defaultValue="orders">
      <label slSegment value="orders">
        <span slSegmentIcon><svg slGlyph name="file-text"></svg></span>
        Purchase orders
      </label>
      <label slSegment value="shipments">
        <span slSegmentIcon><svg slGlyph name="upload"></svg></span>
        Open shipments
      </label>
      <label slSegment value="invoices">
        <span slSegmentIcon><svg slGlyph name="file-spreadsheet"></svg></span>
        Unpaid invoices
      </label>
      <label slSegment value="returns">
        <span slSegmentIcon><svg slGlyph name="rotate-ccw"></svg></span>
        Return requests
      </label>
    </div>
  `,
})
export class SegmentedControlCondense {}
