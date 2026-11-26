import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-slider-range',
  imports: [SlButton, SlField, SlFieldDescription, SlFieldLabel, SlInline, SlSlider, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Order value</label>
        <div
          slSlider
          #scale="slSlider"
          [defaultValue]="[240, 780]"
          [format]="usd"
          [max]="1000"
          [minStepsBetween]="2"
          [step]="10"
          [thumbLabels]="thumbLabels"
        ></div>
        <span slFieldDescription>The thumbs stay at least 20 dollars apart.</span>
      </div>
      <div slInline [gap]="3">
        <button
          slButton
          type="button"
          tone="secondary"
          variant="outline"
          (click)="scale.focusThumb(1)"
        >
          Edit maximum
        </button>
      </div>
    </div>
  `,
})
export class SliderRange {
  protected readonly usd = {
    currency: 'USD',
    maximumFractionDigits: 0,
    style: 'currency',
  } as const;
  protected readonly thumbLabels = ['Minimum order value', 'Maximum order value'];
}
