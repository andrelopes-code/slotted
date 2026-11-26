import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-variants',
  imports: [SlDateField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Order date, outline</label>
        <div slDateField [defaultValue]="ordered" locale="en-US" variant="outline"></div>
      </div>
      <div slField>
        <label slFieldLabel>Delivery date, subtle</label>
        <div slDateField [defaultValue]="delivery" locale="en-US" variant="subtle"></div>
      </div>
      <div slField>
        <label slFieldLabel>Return window ends, plain</label>
        <div slDateField [defaultValue]="returnBy" locale="en-US" variant="plain"></div>
      </div>
    </div>
  `,
})
export class DateFieldVariants {
  protected readonly ordered = plainDate(2026, 9, 14);
  protected readonly delivery = plainDate(2026, 9, 21);
  protected readonly returnBy = plainDate(2026, 10, 21);
}
