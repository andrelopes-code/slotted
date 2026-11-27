import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-appearance',
  imports: [SlDateTimeField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Small</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US" size="sm"></div>
      </div>
      <div slField>
        <label slFieldLabel>Medium</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US" size="md"></div>
      </div>
      <div slField>
        <label slFieldLabel>Large</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US" size="lg"></div>
      </div>
      <div slField>
        <label slFieldLabel>Outline</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US" variant="outline"></div>
      </div>
      <div slField>
        <label slFieldLabel>Subtle</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US" variant="subtle"></div>
      </div>
      <div slField>
        <label slFieldLabel>Plain</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US" variant="plain"></div>
      </div>
    </div>
  `,
})
export class DateTimeFieldAppearance {
  protected readonly slot = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30));
}
