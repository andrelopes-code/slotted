import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-otp-input-states',
  imports: [
    SlField,
    SlFieldDescription,
    SlFieldError,
    SlFieldLabel,
    SlOtpInput,
    SlOtpInputControl,
    SlStack,
  ],
  template: `
    <div slStack [gap]="5">
      <div slField invalid>
        <label slFieldLabel>Delivery code</label>
        <div slOtpInput [groups]="[3, 3]"><input slOtpInputControl defaultValue="482910" /></div>
        <span slFieldError>The code does not match the one sent to this phone.</span>
      </div>
      <div slField readOnly>
        <label slFieldLabel>Pickup code</label>
        <div slOtpInput [groups]="[3, 3]"><input slOtpInputControl defaultValue="482915" /></div>
        <span slFieldDescription>Issued with the shipment and fixed after that.</span>
      </div>
      <div slField disabled>
        <label slFieldLabel>Return authorization</label>
        <div slOtpInput [groups]="[3, 3]"><input slOtpInputControl defaultValue="48" /></div>
        <span slFieldDescription>Available once the carrier scans the parcel.</span>
      </div>
    </div>
  `,
})
export class OtpInputStates {}
