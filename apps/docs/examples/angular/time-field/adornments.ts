import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField, SlTimeFieldEnd, SlTimeFieldStart } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-adornments',
  imports: [
    SlField,
    SlFieldLabel,
    SlGlyph,
    SlIcon,
    SlStack,
    SlTimeField,
    SlTimeFieldEnd,
    SlTimeFieldStart,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Dock opens</label>
        <div slTimeField [defaultValue]="opens">
          <span slTimeFieldStart
            ><span slIcon><svg slGlyph name="clock"></svg></span
          ></span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Order cutoff</label>
        <div slTimeField [defaultValue]="cutoff">
          <span slTimeFieldEnd>CET</span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Last pickup</label>
        <div slTimeField [defaultValue]="lastPickup">
          <span slTimeFieldStart
            ><span slIcon><svg slGlyph name="clock"></svg></span
          ></span>
          <span slTimeFieldEnd>CET</span>
        </div>
      </div>
    </div>
  `,
})
export class TimeFieldAdornments {
  protected readonly opens = { hour: 6, minute: 0, second: 0 };
  protected readonly cutoff = { hour: 17, minute: 0, second: 0 };
  protected readonly lastPickup = { hour: 18, minute: 30, second: 0 };
}
