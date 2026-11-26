import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-format',
  imports: [SlField, SlFieldLabel, SlSlider, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Unit price</label>
        <div slSlider [defaultValue]="1480" [format]="usd" [max]="4000" [step]="20"></div>
      </div>
      <div slField>
        <label slFieldLabel>Gross margin</label>
        <div slSlider [defaultValue]="0.34" [format]="percent" [max]="1" [step]="0.01"></div>
      </div>
      <div slField>
        <label slFieldLabel>Pallet weight</label>
        <div slSlider [defaultValue]="640" [format]="weight" [max]="1200" [step]="10"></div>
      </div>
      <div slField>
        <label slFieldLabel>Unit price in euros, German format</label>
        <div
          slSlider
          locale="de-DE"
          [defaultValue]="1480"
          [format]="eur"
          [max]="4000"
          [step]="20"
        ></div>
      </div>
    </div>
  `,
})
export class SliderFormat {
  protected readonly usd = {
    currency: 'USD',
    maximumFractionDigits: 0,
    style: 'currency',
  } as const;
  protected readonly eur = { currency: 'EUR', style: 'currency' } as const;
  protected readonly weight = { style: 'unit', unit: 'kilogram' } as const;
  protected readonly percent = { style: 'percent' } as const;
}
