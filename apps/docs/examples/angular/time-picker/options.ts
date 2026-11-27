import { Component } from '@angular/core';
import { SlClockSlot } from '@slotted/angular/clock';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-options',
  imports: [SlClockSlot, SlField, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Receiving appointment</label>
        <div
          slTimePicker
          [defaultValue]="booked"
          [options]="appointments"
          [referenceTime]="now"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Receiving appointment, with status</label>
        <div
          slTimePicker
          [defaultValue]="booked"
          [isTimeUnavailable]="isBooked"
          [options]="appointments"
          [referenceTime]="now"
        >
          <ng-template slClockSlot let-state="state">{{
            state.unavailable ? state.label + ' booked' : state.label
          }}</ng-template>
        </div>
      </div>
    </div>
  `,
})
export class TimePickerOptions {
  protected readonly now = plainTime(10, 20);
  protected readonly booked = plainTime(13, 45);
  protected readonly appointments = [
    plainTime(8, 40),
    plainTime(9, 20),
    plainTime(10, 10),
    plainTime(13, 45),
    plainTime(15, 20),
    plainTime(18, 30),
  ];
  protected readonly isBooked = (time: PlainTime) => time.hour === 10;
}
