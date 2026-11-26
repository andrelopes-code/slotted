import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-states',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlSlider, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Safety stock</label>
        <div slSlider [defaultValue]="62"></div>
      </div>
      <div slField>
        <label slFieldLabel>Refill buffer</label>
        <div slSlider [defaultValue]="92" invalid></div>
        <span slFieldDescription>Above the 90% ceiling.</span>
      </div>
      <div slField>
        <label slFieldLabel>Minimum order, set by policy</label>
        <div slSlider [defaultValue]="30" readOnly></div>
      </div>
      <div slField>
        <label slFieldLabel>Hold limit, locked</label>
        <div slSlider [defaultValue]="30" disabled></div>
      </div>
    </div>
  `,
})
export class SliderStates {}
