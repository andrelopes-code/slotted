import { Component } from '@angular/core';
import { SlDateField, SlDateFieldEnd, SlDateFieldStart } from '@slotted/angular/date-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-adornments',
  imports: [
    SlDateField,
    SlDateFieldEnd,
    SlDateFieldStart,
    SlField,
    SlFieldLabel,
    SlGlyph,
    SlIcon,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Cut-off date</label>
        <div slDateField [defaultValue]="cutOff" locale="en-US">
          <span slDateFieldStart
            ><span slIcon><svg slGlyph name="calendar"></svg></span
          ></span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Pickup window opens</label>
        <div slDateField [defaultValue]="pickup" locale="en-US">
          <span slDateFieldEnd>Central time</span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Statement closes</label>
        <div slDateField [defaultValue]="closes" locale="en-US">
          <span slDateFieldStart
            ><span slIcon><svg slGlyph name="calendar"></svg></span
          ></span>
          <span slDateFieldEnd>UTC-5</span>
        </div>
      </div>
    </div>
  `,
})
export class DateFieldAdornments {
  protected readonly cutOff = plainDate(2026, 9, 30);
  protected readonly pickup = plainDate(2026, 10, 5);
  protected readonly closes = plainDate(2026, 10, 31);
}
