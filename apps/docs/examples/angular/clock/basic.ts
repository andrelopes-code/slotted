import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-basic',
  imports: [SlClock],
  template: `<div slClock aria-label="Pickup time" [defaultValue]="pickup"></div>`,
})
export class ClockBasic {
  protected readonly pickup = plainTime(14, 30);
}
