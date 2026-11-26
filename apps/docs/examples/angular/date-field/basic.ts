import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';

@Component({
  selector: 'app-date-field-basic',
  imports: [SlDateField, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Ship date</label>
      <div slDateField locale="en-US"></div>
      <span slFieldDescription>Orders placed before 2 PM leave the warehouse the same day.</span>
    </div>
  `,
})
export class DateFieldBasic {}
