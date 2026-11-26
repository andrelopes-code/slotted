import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-relative',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Driver arrives</label>
        <div slTimeField [hourCycle]="24" [referenceTime]="now"></div>
        <span slFieldDescription>
          Press + on a segment and type 40m: the preview reads 15:20 before Enter commits it.
        </span>
      </div>
      <div slField>
        <label slFieldLabel>Cutoff for same-day dispatch</label>
        <div slTimeField [hourCycle]="24" [referenceTime]="now" [relative]="false"></div>
        <span slFieldDescription>Relative entry is off: +, - and = do nothing.</span>
      </div>
    </div>
  `,
})
export class TimeFieldRelative {
  protected readonly now = { hour: 14, minute: 40, second: 0 };
}
