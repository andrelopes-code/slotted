import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-hour-cycle',
  imports: [SlClock, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Depot in Memphis, 12-hour cycle</p>
        <div
          slClock
          aria-label="Departure, 12-hour cycle"
          [defaultValue]="departure"
          [hourCycle]="12"
        ></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Depot in Rotterdam, 24-hour cycle</p>
        <div
          slClock
          aria-label="Departure, 24-hour cycle"
          [defaultValue]="departure"
          [hourCycle]="24"
        ></div>
      </div>
    </div>
  `,
})
export class ClockHourCycle {
  protected readonly departure = plainTime(18, 45);
}
