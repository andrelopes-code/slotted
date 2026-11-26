import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { provideSliderDefaults, SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-defaults',
  imports: [SlField, SlFieldLabel, SlSlider, SlStack],
  providers: [provideSliderDefaults({ valueLabel: 'always' })],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Reorder point</label>
        <div slSlider [defaultValue]="120" [max]="500" [step]="10"></div>
      </div>
      <div slField>
        <label slFieldLabel>Safety stock</label>
        <div slSlider [defaultValue]="45" [max]="200"></div>
      </div>
      <div slField>
        <label slFieldLabel>Supplier lead time, in days</label>
        <div slSlider valueLabel="auto" [defaultValue]="9" [max]="30"></div>
      </div>
    </div>
  `,
})
export class SliderDefaults {}
