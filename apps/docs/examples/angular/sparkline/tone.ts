import { Component } from '@angular/core';
import { SlSparkline } from '@slotted/angular/sparkline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-sparkline-tone',
  imports: [SlSparkline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (line of trendLines; track line.tone) {
        <div slStack [gap]="1">
          <span slText size="sm" tone="muted">{{ line.tone }}</span>
          <span slSparkline [data]="line.data" [label]="line.label" [tone]="line.tone"></span>
        </div>
      }
    </div>
  `,
})
export class SparklineToneExample {
  readonly trendLines = [
    { label: 'Last quarter', tone: 'neutral', data: [61, 64, 62, 66, 65, 68, 67, 70] },
    { label: 'Orders', tone: 'accent', data: [42, 48, 45, 53, 61, 58, 66, 72] },
    { label: 'Returns', tone: 'secondary', data: [14, 12, 15, 13, 16, 14, 17, 15] },
    { label: 'Inbound pallets', tone: 'info', data: [30, 34, 29, 38, 41, 36, 44, 47] },
    { label: 'Error rate', tone: 'success', data: [4.2, 3.9, 4.1, 3.4, 3.1, 2.8, 2.9, 2.4] },
    { label: 'Backorders', tone: 'warning', data: [18, 22, 19, 25, 24, 29, 27, 31] },
    { label: 'Lead time', tone: 'danger', data: [3.1, 3.3, 3.2, 3.8, 4.1, 4.6, 5.2, 5.9] },
  ] as const;
}
