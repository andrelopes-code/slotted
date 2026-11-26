import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';

@Component({
  selector: 'app-segmented-control-field',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlSegment, SlSegmentedControl],
  template: `
    <div slField size="lg">
      <label slFieldLabel>Invoice currency</label>
      <div slSegmentedControl defaultValue="usd" name="currency">
        <label slSegment value="usd">USD</label>
        <label slSegment value="eur">EUR</label>
        <label slSegment value="gbp">GBP</label>
      </div>
      <span slFieldDescription>Totals convert at the exchange rate of the issue date.</span>
    </div>
  `,
})
export class SegmentedControlField {}
