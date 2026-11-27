import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-now',
  imports: [SlClock],
  template: `
    <div slClock aria-label="Reschedule pickup" [defaultValue]="pickup" [now]="now"></div>
  `,
})
export class ClockNow {
  protected readonly pickup = plainTime(14, 30);
  protected readonly now = plainTime(10, 20);
}
