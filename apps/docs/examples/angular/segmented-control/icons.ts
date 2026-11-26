import { Component } from '@angular/core';
import { SlGlyph } from '@slotted/angular/icon';
import { SlSegment, SlSegmentIcon, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-icons',
  imports: [SlGlyph, SlSegment, SlSegmentIcon, SlSegmentedControl],
  template: `
    <div slSegmentedControl aria-label="Shipment status" defaultValue="shipped">
      <label slSegment value="pending">
        <span slSegmentIcon><svg slGlyph name="clock"></svg></span>
        Pending
      </label>
      <label slSegment value="shipped">
        <span slSegmentIcon><svg slGlyph name="check"></svg></span>
        Shipped
      </label>
      <label slSegment value="cancelled">
        <span slSegmentIcon><svg slGlyph name="circle-x"></svg></span>
        Cancelled
      </label>
    </div>
  `,
})
export class SegmentedControlIcons {}
