import { Component } from '@angular/core';
import { provideDateFieldDefaults, SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-defaults',
  imports: [SlDateField, SlField, SlFieldLabel, SlStack],
  providers: [provideDateFieldDefaults({ size: 'sm', variant: 'subtle' })],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Opened</label>
        <div slDateField [defaultValue]="opened" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>Last updated</label>
        <div slDateField [defaultValue]="updated" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>Closes, stated on the control</label>
        <div slDateField [defaultValue]="closes" locale="en-US" size="lg" variant="outline"></div>
      </div>
    </div>
  `,
})
export class DateFieldDefaults {
  protected readonly opened = plainDate(2026, 8, 3);
  protected readonly updated = plainDate(2026, 9, 18);
  protected readonly closes = plainDate(2026, 12, 1);
}
