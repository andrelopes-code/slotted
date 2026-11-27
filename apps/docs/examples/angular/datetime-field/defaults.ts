import { Component } from '@angular/core';
import { provideDateTimeFieldDefaults, SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-defaults',
  imports: [SlDateTimeField, SlField, SlFieldLabel, SlStack],
  providers: [provideDateTimeFieldDefaults({ hourCycle: 24, size: 'sm', variant: 'subtle' })],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Opened</label>
        <div slDateTimeField [defaultValue]="opened" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>Last updated</label>
        <div slDateTimeField [defaultValue]="updated" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>Closes, stated on the control</label>
        <div
          slDateTimeField
          [defaultValue]="closes"
          [hourCycle]="12"
          locale="en-US"
          size="lg"
          variant="outline"
        ></div>
      </div>
    </div>
  `,
})
export class DateTimeFieldDefaultsExample {
  protected readonly opened = plainDateTime(plainDate(2026, 8, 3), plainTime(8, 15));
  protected readonly updated = plainDateTime(plainDate(2026, 9, 18), plainTime(16, 40));
  protected readonly closes = plainDateTime(plainDate(2026, 12, 1), plainTime(17, 0));
}
