import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-granularity',
  imports: [SlDateTimeField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Shift starts</label>
        <div
          slDateTimeField
          [defaultValue]="scan"
          granularity="hour"
          [hourCycle]="24"
          locale="en-US"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Delivery window opens</label>
        <div
          slDateTimeField
          [defaultValue]="scan"
          granularity="minute"
          [hourCycle]="24"
          locale="en-US"
        ></div>
      </div>
      <div slField>
        <label slFieldLabel>Pallet scanned at</label>
        <div
          slDateTimeField
          [defaultValue]="scan"
          granularity="second"
          [hourCycle]="24"
          locale="en-US"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeFieldGranularity {
  protected readonly scan = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30, 45));
}
