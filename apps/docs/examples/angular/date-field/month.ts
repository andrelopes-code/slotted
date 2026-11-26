import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-month',
  imports: [SlDateField, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Billing month</label>
        <div
          slDateField
          [defaultValue]="billing"
          granularity="month"
          locale="en-US"
          name="billing-month"
        ></div>
        <span slFieldDescription>Submitted as 2026-09 under billing-month.</span>
      </div>
      <div slField>
        <label slFieldLabel>Fiscal period</label>
        <div slDateField granularity="month" locale="de-DE"></div>
      </div>
    </div>
  `,
})
export class DateFieldMonth {
  protected readonly billing = plainDate(2026, 9, 1);
}
