import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-relative',
  imports: [SlDateTimeField, SlField, SlFieldDescription, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Driver arrives</label>
        <div slDateTimeField [hourCycle]="24" locale="en-US" [referenceDateTime]="now"></div>
        <span slFieldDescription>
          Press + on a segment and type 90m: the preview shows the new date and 00:30 before Enter
          commits it.
        </span>
      </div>
      <div slField>
        <label slFieldLabel>Cutoff for same-day dispatch</label>
        <div
          slDateTimeField
          [hourCycle]="24"
          locale="en-US"
          [referenceDateTime]="now"
          [relative]="false"
        ></div>
        <span slFieldDescription>Relative entry is off: +, - and = do nothing.</span>
      </div>
    </div>
  `,
})
export class DateTimeFieldRelative {
  protected readonly now = plainDateTime(plainDate(2026, 9, 30), plainTime(23, 0));
}
