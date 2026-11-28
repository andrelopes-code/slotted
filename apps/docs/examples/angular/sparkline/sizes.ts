import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-sizes',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">sm, 20 px, for a table row</span>
        <span slSparkline [data]="orders" label="Orders per week" size="sm"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">md, 32 px, for a card</span>
        <span slSparkline [data]="orders" label="Orders per week" size="md"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">lg, 48 px, for a card that leads a page</span>
        <span slSparkline [data]="orders" label="Orders per week" size="lg"></span>
      </div>
    </div>
  `,
})
export class SparklineSizes {
  readonly orders = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];
}
