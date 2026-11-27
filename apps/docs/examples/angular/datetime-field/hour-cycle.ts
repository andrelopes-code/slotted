import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-hour-cycle',
  imports: [SlDateTimeField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>12-hour clock, en-US</label>
        <div slDateTimeField [defaultValue]="shiftStart" [hourCycle]="12" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>12-hour clock, ja-JP</label>
        <div slDateTimeField [defaultValue]="shiftStart" [hourCycle]="12" locale="ja-JP"></div>
      </div>
      <div slField>
        <label slFieldLabel>24-hour clock, en-US</label>
        <div slDateTimeField [defaultValue]="shiftStart" [hourCycle]="24" locale="en-US"></div>
      </div>
    </div>
  `,
})
export class DateTimeFieldHourCycle {
  protected readonly shiftStart = plainDateTime(plainDate(2026, 10, 5), plainTime(0, 30));
}
