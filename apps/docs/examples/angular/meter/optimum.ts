import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SUPPLIES = [
  { name: 'Pallet wrap', level: 80 },
  { name: 'Shipping labels', level: 45 },
  { name: 'Packing tape', level: 15 },
] as const;

@Component({
  selector: 'app-meter-optimum',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      @for (supply of supplies; track supply.name) {
        <div slStack [gap]="1">
          <span slText size="sm">{{ supply.name }}, {{ supply.level }}% of the bin</span>
          <div
            slMeter
            [attr.aria-label]="supply.name + ' stock level'"
            [high]="60"
            [low]="25"
            [optimum]="100"
            [value]="supply.level"
          ></div>
        </div>
      }
    </div>
  `,
})
export class MeterOptimum {
  readonly supplies = SUPPLIES;
}
