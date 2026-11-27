import { Component } from '@angular/core';
import { SlClock, SlClockSlot } from '@slotted/angular/clock';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-slots',
  imports: [SlClock, SlClockSlot],
  template: `
    <div
      slClock
      aria-label="Receiving appointment"
      [defaultValue]="booked"
      [isTimeUnavailable]="isBooked"
      [options]="appointments"
    >
      <ng-template slClockSlot let-state="state">{{
        state.unavailable ? state.label + ' booked' : state.label
      }}</ng-template>
    </div>
  `,
})
export class ClockSlots {
  protected readonly appointments = [
    plainTime(8, 40),
    plainTime(9, 20),
    plainTime(10, 10),
    plainTime(13, 45),
    plainTime(15, 20),
    plainTime(18, 30),
  ];
  protected readonly booked = plainTime(13, 45);
  protected readonly isBooked = (time: PlainTime) => time.hour === 10;
}
