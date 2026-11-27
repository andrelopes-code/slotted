import { Component } from '@angular/core';
import {
  SlDateTimeField,
  SlDateTimeFieldEnd,
  SlDateTimeFieldStart,
} from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-adornments',
  imports: [
    SlDateTimeField,
    SlDateTimeFieldEnd,
    SlDateTimeFieldStart,
    SlField,
    SlFieldLabel,
    SlGlyph,
    SlIcon,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Cutoff</label>
        <div slDateTimeField [defaultValue]="cutoff" locale="en-US">
          <span slDateTimeFieldStart
            ><span slIcon><svg slGlyph name="calendar"></svg></span
          ></span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Pickup window opens</label>
        <div slDateTimeField [defaultValue]="pickup" locale="en-US">
          <span slDateTimeFieldEnd>Central time</span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Statement closes</label>
        <div slDateTimeField [defaultValue]="closes" locale="en-US">
          <span slDateTimeFieldStart
            ><span slIcon><svg slGlyph name="calendar"></svg></span
          ></span>
          <span slDateTimeFieldEnd>UTC-5</span>
        </div>
      </div>
    </div>
  `,
})
export class DateTimeFieldAdornments {
  protected readonly cutoff = plainDateTime(plainDate(2026, 9, 30), plainTime(17, 0));
  protected readonly pickup = plainDateTime(plainDate(2026, 10, 5), plainTime(9, 0));
  protected readonly closes = plainDateTime(plainDate(2026, 10, 31), plainTime(23, 59));
}
