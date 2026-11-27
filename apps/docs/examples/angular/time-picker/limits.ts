import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimePicker } from '@slotted/angular/time-picker';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-time-picker-limits',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimePicker],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Receiving hours</label>
        <div
          slTimePicker
          [defaultValue]="afternoon"
          [hourCycle]="24"
          [max]="latest"
          [min]="earliest"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>The dock receives from 08:00 to 18:00.</span>
      </div>
      <div slField>
        <label slFieldLabel>Late delivery</label>
        <div
          slTimePicker
          [defaultValue]="late"
          [hourCycle]="24"
          [max]="latest"
          [min]="earliest"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>
          19:30 is after the last receiving time, so the picker is invalid.
        </span>
      </div>
      <div slField>
        <label slFieldLabel>Pickup time</label>
        <div
          slTimePicker
          [defaultValue]="afternoon"
          [hourCycle]="24"
          [isTimeUnavailable]="isLunch"
          [referenceTime]="now"
        ></div>
        <span slFieldDescription>The dock is closed from 12:00 to 12:59.</span>
      </div>
    </div>
  `,
})
export class TimePickerLimits {
  protected readonly now = plainTime(10, 20);
  protected readonly afternoon = plainTime(14, 30);
  protected readonly late = plainTime(19, 30);
  protected readonly earliest = plainTime(8);
  protected readonly latest = plainTime(18);
  protected readonly isLunch = (time: PlainTime) => time.hour === 12;
}
