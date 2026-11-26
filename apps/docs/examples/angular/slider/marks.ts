import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-marks',
  imports: [SlField, SlFieldLabel, SlSlider, SlStack],
  template: `
    <div slStack [gap]="6">
      <div slField>
        <label slFieldLabel>Delivery speed</label>
        <div slSlider [defaultValue]="25" [marks]="speeds" [step]="25" valueLabel="none"></div>
      </div>
      <div slField>
        <label slFieldLabel>Reorder multiplier</label>
        <div slSlider [defaultValue]="6" [marks]="[2, 4, 6, 8]" [max]="10"></div>
      </div>
    </div>
  `,
})
export class SliderMarks {
  protected readonly speeds = [
    { label: 'Economy', value: 0 },
    { label: 'Standard', value: 25 },
    { label: 'Priority', value: 50 },
    { label: 'Express', value: 75 },
    { label: 'Same day', value: 100 },
  ];
}
