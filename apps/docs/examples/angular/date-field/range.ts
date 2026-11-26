import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { dayOfWeek, plainDate, type PlainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-range',
  imports: [SlDateField, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Pickup date</label>
        <div
          slDateField
          [defaultValue]="pickup"
          locale="en-US"
          [max]="latest"
          [min]="earliest"
        ></div>
        <span slFieldDescription>The carrier books pickups from October 1 to October 31.</span>
      </div>
      <div slField>
        <label slFieldLabel>Delivery date</label>
        <div
          slDateField
          [defaultValue]="delivery"
          [isDateUnavailable]="isWeekend"
          locale="en-US"
        ></div>
        <span slFieldDescription>Deliveries run Monday to Friday.</span>
      </div>
    </div>
  `,
})
export class DateFieldRange {
  protected readonly earliest = plainDate(2026, 10, 1);
  protected readonly latest = plainDate(2026, 10, 31);
  protected readonly pickup = plainDate(2026, 11, 3);
  protected readonly delivery = plainDate(2026, 10, 10);
  protected readonly isWeekend = (date: PlainDate) =>
    dayOfWeek(date) === 0 || dayOfWeek(date) === 6;
}
