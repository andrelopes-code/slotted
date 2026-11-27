import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-meter-basic',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <span slText>Reno warehouse capacity</span>
      <div slMeter aria-label="Reno warehouse capacity" [max]="2400" [value]="1632"></div>
      <span slText size="sm" tone="muted">1,632 of 2,400 pallet positions in use.</span>
    </div>
  `,
})
export class MeterBasic {}
