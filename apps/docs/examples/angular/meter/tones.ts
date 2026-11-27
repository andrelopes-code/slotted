import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const READINGS = [
  { tone: 'accent', label: 'Orders picked', value: 74 },
  { tone: 'secondary', label: 'Returns processed', value: 52 },
  { tone: 'neutral', label: 'Draft invoices reviewed', value: 38 },
  { tone: 'info', label: 'Inbound containers unloaded', value: 61 },
  { tone: 'success', label: 'Carrier on-time rate', value: 94 },
  { tone: 'warning', label: 'Quarterly budget used', value: 82 },
  { tone: 'danger', label: 'Backorder limit reached', value: 97 },
] as const;

@Component({
  selector: 'app-meter-tones',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      @for (row of readings; track row.tone) {
        <div slStack [gap]="1">
          <span slText size="sm">{{ row.label }}, {{ row.tone }}</span>
          <div slMeter [attr.aria-label]="row.label" [tone]="row.tone" [value]="row.value"></div>
        </div>
      }
    </div>
  `,
})
export class MeterTones {
  readonly readings = READINGS;
}
