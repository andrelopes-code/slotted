import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-origin',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlSlider, SlStack],
  template: `
    <div slStack [gap]="6">
      <div slField>
        <label slFieldLabel>Forecast adjustment</label>
        <div
          slSlider
          [defaultValue]="5"
          [format]="adjustment"
          [marks]="adjustmentMarks"
          [max]="20"
          [min]="-20"
          [origin]="0"
        ></div>
        <span slFieldDescription>The fill runs outward from the baseline.</span>
      </div>
      <div slField>
        <label slFieldLabel>Longest accepted lead time</label>
        <div slSlider [defaultValue]="5" [format]="days" [max]="14" [min]="1" origin="max"></div>
        <span slFieldDescription>The fill runs from the maximum down to the value.</span>
      </div>
    </div>
  `,
})
export class SliderOrigin {
  protected readonly adjustment = {
    signDisplay: 'exceptZero',
    style: 'unit',
    unit: 'percent',
  } as const;
  protected readonly adjustmentMarks = [
    { label: '-20%', value: -20 },
    { label: 'Baseline', value: 0 },
    { label: '+20%', value: 20 },
  ];
  protected readonly days = { style: 'unit', unit: 'day', unitDisplay: 'long' } as const;
}
