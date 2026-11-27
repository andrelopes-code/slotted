import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-bounds',
  imports: [SlClock],
  template: `
    <div
      slClock
      aria-label="Service visit"
      [defaultValue]="start"
      [isTimeUnavailable]="isLunch"
      [max]="closing"
      [min]="opening"
    ></div>
  `,
})
export class ClockBounds {
  protected readonly start = plainTime(9, 0);
  protected readonly opening = plainTime(8, 0);
  protected readonly closing = plainTime(18, 0);
  protected readonly isLunch = (time: PlainTime) => time.hour === 12;
}
