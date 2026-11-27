import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SIZES = [
  { size: 'sm', label: 'Pick accuracy, sm', value: 35 },
  { size: 'md', label: 'Dock utilization, md', value: 58 },
  { size: 'lg', label: 'Quarterly fill rate, lg', value: 72 },
] as const;

@Component({
  selector: 'app-meter-sizes',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      @for (row of sizes; track row.size) {
        <div slStack [gap]="1">
          <span slText size="sm">{{ row.label }}</span>
          <div slMeter [attr.aria-label]="row.label" [size]="row.size" [value]="row.value"></div>
        </div>
      }
    </div>
  `,
})
export class MeterSizes {
  readonly sizes = SIZES;
}
