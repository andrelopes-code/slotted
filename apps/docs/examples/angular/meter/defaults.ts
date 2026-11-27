import { Component } from '@angular/core';
import { provideMeterDefaults, SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-meter-defaults',
  imports: [SlMeter, SlStack, SlText],
  providers: [provideMeterDefaults({ size: 'lg' })],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm">Pick rate, lg from the provider</span>
        <div slMeter aria-label="Pick rate" [value]="64"></div>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm">Pack rate, lg from the provider</span>
        <div slMeter aria-label="Pack rate" [value]="81"></div>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm">Ship rate, sm stated on the meter</span>
        <div slMeter aria-label="Ship rate" size="sm" [value]="47"></div>
      </div>
    </div>
  `,
})
export class MeterDefaultsExample {}
