import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';

@Component({
  selector: 'app-otp-input-mask',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlOtpInput, SlOtpInputControl],
  template: `
    <div slField>
      <label slFieldLabel>Authorization PIN</label>
      <div slOtpInput attached length="4" mask>
        <input slOtpInputControl autocomplete="off" defaultValue="539" />
      </div>
      <span slFieldDescription>Required to release a held shipment.</span>
    </div>
  `,
})
export class OtpInputMask {}
