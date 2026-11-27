import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-steps',
  imports: [SlClock, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Dock door slots, every 15 minutes</p>
        <div slClock aria-label="Dock door slot" [defaultValue]="noon" [step]="900"></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Carrier pickups, every 5 minutes</p>
        <div slClock aria-label="Carrier pickup" [defaultValue]="noon" [step]="300"></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Shift handover, every minute</p>
        <div slClock aria-label="Shift handover" [defaultValue]="noon" [step]="60"></div>
      </div>
    </div>
  `,
})
export class ClockSteps {
  protected readonly noon = plainTime(12, 0);
}
