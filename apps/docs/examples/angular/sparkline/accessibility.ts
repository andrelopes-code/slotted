import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-accessibility',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">
          formatOptions, read as Fill rate: 96.1%, up 3.2% since 92.9%
        </span>
        <span slSparkline [data]="fillRate" [formatOptions]="percent" label="Fill rate"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">valueFormatter, numbers written in points</span>
        <span slSparkline [data]="fillRate" label="Fill rate" [valueFormatter]="points"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">locale, numbers written with a decimal comma</span>
        <span
          slSparkline
          [data]="fillRate"
          [formatOptions]="percent"
          label="Fill rate"
          locale="pt-BR"
        ></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">
          messages, the sentence for a rising series reworded
        </span>
        <span
          slSparkline
          [data]="fillRate"
          [formatOptions]="percent"
          label="Fill rate"
          [messages]="rising"
        ></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">description, the whole name replaced</span>
        <span
          slSparkline
          [data]="fillRate"
          description="Fill rate held above 92% for twelve weeks"
          label="Fill rate"
        ></span>
      </div>
    </div>
  `,
})
export class SparklineAccessibility {
  readonly fillRate = [
    0.929, 0.934, 0.931, 0.938, 0.942, 0.936, 0.945, 0.951, 0.948, 0.955, 0.958, 0.961,
  ];
  readonly percent = { maximumFractionDigits: 1, style: 'percent' } as const;
  readonly points = (value: number) => `${(value * 100).toFixed(1)} pts`;
  readonly rising = { up: '{last}, rising {change} since {first}' };
}
