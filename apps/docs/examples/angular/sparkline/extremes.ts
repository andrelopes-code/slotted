import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-extremes',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">400 points</span>
        <span slSparkline [data]="requestsPerMinute" label="Requests per minute"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Values below zero</span>
        <span slSparkline [data]="netStock" label="Net stock change" type="bar"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Right to left</span>
        <div dir="rtl">
          <span slSparkline [data]="orders" label="Orders per week"></span>
        </div>
      </div>
    </div>
  `,
})
export class SparklineExtremes {
  readonly requestsPerMinute = Array.from(
    { length: 400 },
    (_, index) => Math.round(120 + 40 * Math.sin(index / 12)) + (index % 9) * 3,
  );
  readonly netStock = [-12, 8, 15, -6, -20, 4, 18, 26, -9, 11, 22, 14];
  readonly orders = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];
}
