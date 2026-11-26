import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-states',
  imports: [SlDateField, SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Delivery date</label>
        <div slDateField locale="en-US" required></div>
        <span slFieldDescription>Required to book the carrier.</span>
      </div>
      <div slField>
        <label slFieldLabel>Invoice date</label>
        <div slDateField [defaultValue]="invoiced" invalid locale="en-US"></div>
        <span slFieldError>The invoice date is after the due date.</span>
      </div>
      <div slField>
        <label slFieldLabel>Order date</label>
        <div slDateField [defaultValue]="ordered" locale="en-US" readOnly></div>
        <span slFieldDescription>Set when the order was placed.</span>
      </div>
      <div slField>
        <label slFieldLabel>Return by</label>
        <div slDateField [defaultValue]="returnBy" disabled locale="en-US"></div>
        <span slFieldDescription>Returns open once the order is delivered.</span>
      </div>
    </div>
  `,
})
export class DateFieldStates {
  protected readonly invoiced = plainDate(2026, 9, 30);
  protected readonly ordered = plainDate(2026, 9, 9);
  protected readonly returnBy = plainDate(2026, 10, 9);
}
