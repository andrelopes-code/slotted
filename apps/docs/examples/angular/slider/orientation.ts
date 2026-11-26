import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlSlider } from '@slotted/angular/slider';

@Component({
  selector: 'app-slider-orientation',
  imports: [SlField, SlFieldLabel, SlInline, SlSlider],
  template: `
    <div slInline [gap]="8">
      <div slField>
        <label slFieldLabel>Morning</label>
        <div slSlider orientation="vertical" [defaultValue]="14" [max]="20"></div>
      </div>
      <div slField>
        <label slFieldLabel>Afternoon</label>
        <div slSlider orientation="vertical" [defaultValue]="9" [max]="20"></div>
      </div>
      <div slField>
        <label slFieldLabel>Night</label>
        <div slSlider orientation="vertical" [defaultValue]="4" [max]="20"></div>
      </div>
    </div>
  `,
})
export class SliderOrientation {}
