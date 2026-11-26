import { Component } from '@angular/core';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-segmented-control-states',
  imports: [SlField, SlFieldError, SlFieldLabel, SlSegment, SlSegmentedControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Carrier service</label>
        <div slSegmentedControl defaultValue="ground">
          <label slSegment value="ground">Ground</label>
          <label slSegment value="air">Air</label>
          <label slSegment value="sea" disabled>Sea</label>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Billing currency</label>
        <div slSegmentedControl defaultValue="usd" disabled>
          <label slSegment value="usd">USD</label>
          <label slSegment value="eur">EUR</label>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Fiscal quarter</label>
        <div slSegmentedControl defaultValue="q3" readOnly>
          <label slSegment value="q1">Q1</label>
          <label slSegment value="q2">Q2</label>
          <label slSegment value="q3">Q3</label>
          <label slSegment value="q4">Q4</label>
        </div>
      </div>
      <div slField invalid>
        <label slFieldLabel>Delivery window</label>
        <div slSegmentedControl required>
          <label slSegment value="morning">Morning</label>
          <label slSegment value="afternoon">Afternoon</label>
          <label slSegment value="evening">Evening</label>
        </div>
        <span slFieldError>Choose a delivery window before scheduling.</span>
      </div>
    </div>
  `,
})
export class SegmentedControlStates {}
