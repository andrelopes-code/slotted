import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-granularity',
  imports: [SlClock, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Shift start, hour</p>
        <div slClock aria-label="Shift start" [defaultValue]="cutoff" granularity="hour"></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Order cutoff, minute</p>
        <div slClock aria-label="Order cutoff" [defaultValue]="cutoff" granularity="minute"></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Scan timestamp, second</p>
        <div
          slClock
          aria-label="Scan timestamp"
          [defaultValue]="cutoff"
          granularity="second"
          [step]="15"
        ></div>
      </div>
    </div>
  `,
})
export class ClockGranularity {
  protected readonly cutoff = plainTime(16, 30, 15);
}
