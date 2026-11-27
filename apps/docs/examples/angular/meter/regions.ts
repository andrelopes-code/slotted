import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const VOLUMES = [
  { name: 'Archive', used: 41 },
  { name: 'Orders database', used: 72 },
  { name: 'Application logs', used: 93 },
] as const;

@Component({
  selector: 'app-meter-regions',
  imports: [SlMeter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      @for (volume of volumes; track volume.name) {
        <div slStack [gap]="1">
          <span slText size="sm">{{ volume.name }}, {{ volume.used }}% used</span>
          <div
            slMeter
            [attr.aria-label]="volume.name + ' disk usage'"
            [high]="85"
            [low]="60"
            [optimum]="0"
            [value]="volume.used"
          ></div>
        </div>
      }
      <div slStack [gap]="1">
        <span slText size="sm">Scratch space, 93% used, tone info</span>
        <div
          slMeter
          aria-label="Scratch space disk usage"
          tone="info"
          [high]="85"
          [low]="60"
          [optimum]="0"
          [value]="93"
        ></div>
      </div>
    </div>
  `,
})
export class MeterRegions {
  readonly volumes = VOLUMES;
}
