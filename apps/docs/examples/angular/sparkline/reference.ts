import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-reference',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Target of 95%, above the data</span>
        <span slSparkline area [data]="onTime" label="On-time delivery" [reference]="0.95"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Bars drawn from 0 to 100%</span>
        <span
          slSparkline
          [data]="onTime"
          label="On-time delivery"
          [max]="1"
          [min]="0"
          type="bar"
        ></span>
      </div>
    </div>
  `,
})
export class SparklineReference {
  readonly onTime = [0.84, 0.86, 0.85, 0.88, 0.87, 0.89, 0.9, 0.88, 0.91, 0.9, 0.89, 0.91];
}
