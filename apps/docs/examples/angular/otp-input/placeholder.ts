import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-otp-input-placeholder',
  imports: [SlField, SlFieldLabel, SlOtpInput, SlOtpInputControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Delivery code</label>
        <div slOtpInput placeholder="0"><input slOtpInputControl /></div>
      </div>
      <div slField>
        <label slFieldLabel>Backup code</label>
        <div slOtpInput length="8" placeholder="A1B2C3D4">
          <input slOtpInputControl [type]="'alphanumeric'" />
        </div>
      </div>
    </div>
  `,
})
export class OtpInputPlaceholder {}
