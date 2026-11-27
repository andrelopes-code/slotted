import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import {
  dayOfWeek,
  plainDate,
  plainDateTime,
  plainTime,
  type PlainDate,
  type PlainTime,
} from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-limits',
  imports: [SlDateTimeField, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Pickup slot</label>
        <div
          slDateTimeField
          [defaultValue]="pickup"
          [hourCycle]="24"
          locale="en-US"
          [max]="latest"
          [maxTime]="closes"
          [min]="earliest"
          [minTime]="opens"
        ></div>
        <span slFieldDescription>
          Pickups run from October 5 to October 30, between 09:00 and 17:00 on every day.
        </span>
      </div>
      <div slField>
        <label slFieldLabel>Delivery slot</label>
        <div
          slDateTimeField
          [defaultValue]="delivery"
          [hourCycle]="24"
          [isDateUnavailable]="isSunday"
          [isTimeUnavailable]="isLunchHour"
          locale="en-US"
        ></div>
        <span slFieldDescription>No deliveries on Sundays or between 12:00 and 12:59.</span>
      </div>
    </div>
  `,
})
export class DateTimeFieldLimits {
  protected readonly earliest = plainDateTime(plainDate(2026, 10, 5), plainTime(9, 0));
  protected readonly latest = plainDateTime(plainDate(2026, 10, 30), plainTime(17, 0));
  protected readonly opens = plainTime(9, 0);
  protected readonly closes = plainTime(17, 0);
  protected readonly pickup = plainDateTime(plainDate(2026, 10, 12), plainTime(18, 30));
  protected readonly delivery = plainDateTime(plainDate(2026, 10, 13), plainTime(14, 0));
  protected readonly isSunday = (date: PlainDate) => dayOfWeek(date) === 0;
  protected readonly isLunchHour = (time: PlainTime) => time.hour === 12;
}
