import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-meter-accessibility',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm">Fixed income, read as 43.8%</span>
        <div slMeter aria-label="Fixed income" [max]="10000" [value]="4380"></div>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm">Used storage, read as 3 of 5 GB</span>
        <div slMeter aria-label="Used storage" valueText="3 of 5 GB" [max]="5" [value]="3"></div>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm">Fixed income in pt-BR, read with a decimal comma</span>
        <div
          slMeter
          aria-label="Fixed income in pt-BR"
          locale="pt-BR"
          [max]="10000"
          [value]="4380"
        ></div>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm">Equities, read as 31%</span>
        <div
          slMeter
          aria-label="Equities"
          [formatOptions]="wholePercent"
          [max]="10000"
          [value]="3120"
        ></div>
      </div>
    </div>
  `,
})
export class MeterAccessibility {
  readonly wholePercent = { maximumFractionDigits: 0, style: 'percent' } as const;
}
