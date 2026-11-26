import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-appearance',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Size sm</label>
        <div slTimeField size="sm" [defaultValue]="morning"></div>
      </div>
      <div slField>
        <label slFieldLabel>Size md</label>
        <div slTimeField size="md" [defaultValue]="morning"></div>
      </div>
      <div slField>
        <label slFieldLabel>Size lg</label>
        <div slTimeField size="lg" [defaultValue]="morning"></div>
      </div>
      <div slField>
        <label slFieldLabel>Variant outline</label>
        <div slTimeField variant="outline" [defaultValue]="evening"></div>
      </div>
      <div slField>
        <label slFieldLabel>Variant subtle</label>
        <div slTimeField variant="subtle" [defaultValue]="evening"></div>
      </div>
      <div slField>
        <label slFieldLabel>Variant plain</label>
        <div slTimeField variant="plain" [defaultValue]="evening"></div>
      </div>
    </div>
  `,
})
export class TimeFieldAppearance {
  protected readonly morning = { hour: 9, minute: 0, second: 0 };
  protected readonly evening = { hour: 17, minute: 30, second: 0 };
}
