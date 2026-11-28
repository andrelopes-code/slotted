import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-basic',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="1">
      <span slText size="sm" tone="muted">Fill rate, last 12 weeks</span>
      <span slSparkline [data]="fillRate" label="Fill rate"></span>
    </div>
  `,
})
export class SparklineBasic {
  readonly fillRate = [
    0.929, 0.934, 0.931, 0.938, 0.942, 0.936, 0.945, 0.951, 0.948, 0.955, 0.958, 0.961,
  ];
}
