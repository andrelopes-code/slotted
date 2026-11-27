import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-meter-range',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="1">
        <span slText>Truck 14 load</span>
        <div slMeter aria-label="Truck 14 load" [max]="24" [value]="18"></div>
        <span slText size="sm" tone="muted">18 of 24 pallets.</span>
      </div>
      <div slStack [gap]="1">
        <span slText>Cold room 3 temperature</span>
        <div slMeter aria-label="Cold room 3 temperature" [max]="0" [min]="-25" [value]="-18"></div>
        <span slText size="sm" tone="muted">-18 °C on a scale from -25 °C to 0 °C.</span>
      </div>
      <div slStack [gap]="1">
        <span slText>Returns bay overflow</span>
        <div slMeter aria-label="Returns bay overflow" [max]="40" [value]="46"></div>
        <span slText size="sm" tone="muted">
          46 of 40 positions. A value past the range is drawn at its end.
        </span>
      </div>
    </div>
  `,
})
export class MeterRange {}
