import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-sizes',
  imports: [SlField, SlFieldLabel, SlSlider, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField size="sm">
        <label slFieldLabel>Pickers on shift</label>
        <div slSlider [defaultValue]="12" [max]="40"></div>
      </div>
      <div slField size="md">
        <label slFieldLabel>Packing stations open</label>
        <div slSlider [defaultValue]="8" [max]="20"></div>
      </div>
      <div slField size="lg">
        <label slFieldLabel>Dock doors in use</label>
        <div slSlider [defaultValue]="5" [max]="12"></div>
      </div>
    </div>
  `,
})
export class SliderSizes {}
