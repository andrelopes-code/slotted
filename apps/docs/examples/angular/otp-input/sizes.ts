import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-otp-input-sizes',
  imports: [SlField, SlFieldLabel, SlOtpInput, SlOtpInputControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Dock PIN</label>
        <div slOtpInput length="4" size="sm"><input slOtpInputControl /></div>
      </div>
      <div slField>
        <label slFieldLabel>Delivery code</label>
        <div slOtpInput size="md"><input slOtpInputControl /></div>
      </div>
      <div slField>
        <label slFieldLabel>Return authorization</label>
        <div slOtpInput size="lg"><input slOtpInputControl /></div>
      </div>
    </div>
  `,
})
export class OtpInputSizes {}
