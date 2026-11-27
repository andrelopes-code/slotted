import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-locale',
  imports: [SlClock],
  template: `
    <div
      slClock
      aria-label="Shift start"
      locale="en-GB"
      [defaultValue]="start"
      [messages]="shifts"
    ></div>
  `,
})
export class ClockLocale {
  protected readonly start = plainTime(6, 0);
  protected readonly shifts = {
    afternoon: 'Late shift',
    evening: 'Closing shift',
    hours: 'Start hour',
    minutes: 'Start minute',
    morning: 'Early shift',
    night: 'Night shift',
  };
}
