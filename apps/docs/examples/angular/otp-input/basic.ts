import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';

@Component({
  selector: 'app-otp-input-basic',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlOtpInput, SlOtpInputControl],
  template: `
    <div slField>
      <label slFieldLabel>Verification code</label>
      <div slOtpInput [groups]="[3, 3]"><input slOtpInputControl name="code" /></div>
      <span slFieldDescription>Enter the six digits sent to +1 206 •••-4821.</span>
    </div>
  `,
})
export class OtpInputBasic {}
