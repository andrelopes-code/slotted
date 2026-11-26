import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-clear',
  imports: [SlDateField, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Promised delivery</label>
        <div
          slDateField
          clearable
          [defaultValue]="promised"
          locale="en-US"
          [messages]="{ clear: 'Clear the promised delivery date' }"
        ></div>
        <span slFieldDescription>Clear the date to ship as soon as stock arrives.</span>
      </div>
      <div slField>
        <label slFieldLabel>Backorder expected</label>
        <div slDateField clearable locale="en-US"></div>
        <span slFieldDescription>The button appears once a segment holds a digit.</span>
      </div>
    </div>
  `,
})
export class DateFieldClear {
  protected readonly promised = plainDate(2026, 9, 24);
}
