import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-sizes',
  imports: [SlDateField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Invoice date, sm</label>
        <div slDateField [defaultValue]="invoiced" locale="en-US" size="sm"></div>
      </div>
      <div slField>
        <label slFieldLabel>Due date, md</label>
        <div slDateField [defaultValue]="due" locale="en-US" size="md"></div>
      </div>
      <div slField>
        <label slFieldLabel>Payment date, lg</label>
        <div slDateField [defaultValue]="paid" locale="en-US" size="lg"></div>
      </div>
      <div slField size="sm">
        <label slFieldLabel>Credit memo date, from the field</label>
        <div slDateField [defaultValue]="memo" locale="en-US"></div>
      </div>
    </div>
  `,
})
export class DateFieldSizes {
  protected readonly invoiced = plainDate(2026, 9, 1);
  protected readonly due = plainDate(2026, 9, 30);
  protected readonly paid = plainDate(2026, 10, 5);
  protected readonly memo = plainDate(2026, 10, 12);
}
