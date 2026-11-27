import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-basic',
  imports: [SlDateTimeField, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Pickup slot</label>
      <div slDateTimeField [defaultValue]="slot" locale="en-US"></div>
      <span slFieldDescription>The carrier arrives at this date and time.</span>
    </div>
  `,
})
export class DateTimeFieldBasic {
  protected readonly slot = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30));
}
