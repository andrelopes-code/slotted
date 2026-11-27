import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-states',
  imports: [SlDateTimeField, SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Delivery slot</label>
        <div slDateTimeField locale="en-US" required></div>
        <span slFieldDescription>Required to book the carrier.</span>
      </div>
      <div slField>
        <label slFieldLabel>Invoice issued</label>
        <div slDateTimeField [defaultValue]="issued" invalid locale="en-US"></div>
        <span slFieldError>The invoice is dated after the due date.</span>
      </div>
      <div slField>
        <label slFieldLabel>Order placed</label>
        <div slDateTimeField [defaultValue]="placed" locale="en-US" readOnly></div>
        <span slFieldDescription>Set when the order was placed.</span>
      </div>
      <div slField>
        <label slFieldLabel>Return pickup</label>
        <div slDateTimeField [defaultValue]="returns" disabled locale="en-US"></div>
        <span slFieldDescription>Returns open once the order is delivered.</span>
      </div>
    </div>
  `,
})
export class DateTimeFieldStates {
  protected readonly issued = plainDateTime(plainDate(2026, 9, 30), plainTime(17, 45));
  protected readonly placed = plainDateTime(plainDate(2026, 9, 9), plainTime(8, 12));
  protected readonly returns = plainDateTime(plainDate(2026, 10, 9), plainTime(10, 0));
}
