import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';

@Component({
  selector: 'app-slider-basic',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlSlider],
  template: `
    <div slField>
      <label slFieldLabel>Discount cap</label>
      <div slSlider [defaultValue]="0.15" [format]="percent" [max]="0.5" [step]="0.01"></div>
      <span slFieldDescription>Largest discount a sales rep approves without review.</span>
    </div>
  `,
})
export class SliderBasic {
  protected readonly percent = { style: 'percent' } as const;
}
