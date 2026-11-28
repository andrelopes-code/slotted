import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-types',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Line</span>
        <span slSparkline [data]="orders" label="Orders per week"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Line with area</span>
        <span slSparkline area [data]="orders" label="Orders per week"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Monotone curve</span>
        <span slSparkline area curve="monotone" [data]="orders" label="Orders per week"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Bars</span>
        <span slSparkline [data]="orders" label="Orders per week" type="bar"></span>
      </div>
    </div>
  `,
})
export class SparklineTypes {
  readonly orders = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];
}
