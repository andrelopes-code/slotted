import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-value-label',
  imports: [SlField, SlFieldLabel, SlSlider, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>On drag and focus</label>
        <div slSlider valueLabel="auto" [defaultValue]="40"></div>
      </div>
      <div slField>
        <label slFieldLabel>Always shown</label>
        <div slSlider valueLabel="always" [defaultValue]="40"></div>
      </div>
      <div slField>
        <label slFieldLabel>Hidden</label>
        <div slSlider valueLabel="none" [defaultValue]="40"></div>
      </div>
    </div>
  `,
})
export class SliderValueLabel {}
