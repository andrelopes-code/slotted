import { Component } from '@angular/core';
import { provideSparklineDefaults, SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-defaults',
  imports: [SlSparkline, SlStack, SlText],
  providers: [provideSparklineDefaults({ area: true, curve: 'monotone', marker: false })],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Takes the defaults</span>
        <span slSparkline [data]="orders" label="Orders per week"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">States curve, a straight line</span>
        <span slSparkline curve="linear" [data]="orders" label="Orders per week"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">States marker, the disc back</span>
        <span slSparkline [data]="orders" label="Orders per week" marker></span>
      </div>
    </div>
  `,
})
export class SparklineDefaultsExample {
  readonly orders = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];
}
