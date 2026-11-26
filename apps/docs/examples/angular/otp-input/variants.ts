import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-otp-input-variants',
  imports: [SlField, SlFieldLabel, SlOtpInput, SlOtpInputControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Outline</label>
        <div slOtpInput variant="outline"><input slOtpInputControl defaultValue="482" /></div>
      </div>
      <div slField>
        <label slFieldLabel>Subtle</label>
        <div slOtpInput variant="subtle"><input slOtpInputControl defaultValue="482" /></div>
      </div>
    </div>
  `,
})
export class OtpInputVariants {}
