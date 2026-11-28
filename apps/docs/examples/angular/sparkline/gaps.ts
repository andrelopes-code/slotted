import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-gaps',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Line with missing weeks</span>
        <span slSparkline area [data]="weeklyReturns" label="Returns"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Bars with missing weeks</span>
        <span slSparkline [data]="weeklyReturns" label="Returns" type="bar"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">One point</span>
        <span slSparkline [data]="[7]" label="Returns"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Constant series</span>
        <span slSparkline [data]="[8, 8, 8, 8, 8, 8]" label="Returns"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">No data</span>
        <span slSparkline [data]="[]" label="Returns"></span>
      </div>
    </div>
  `,
})
export class SparklineGaps {
  readonly weeklyReturns = [10, 12, null, null, 15, 14, 16, null, 18, 19];
}
