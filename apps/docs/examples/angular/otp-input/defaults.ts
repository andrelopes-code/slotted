import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { provideOtpInputDefaults, SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-otp-input-defaults',
  imports: [SlField, SlFieldLabel, SlOtpInput, SlOtpInputControl, SlStack],
  providers: [provideOtpInputDefaults({ attached: true, length: 4, variant: 'subtle' })],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Dock PIN</label>
        <div slOtpInput><input slOtpInputControl /></div>
      </div>
      <div slField>
        <label slFieldLabel>Pallet seal code</label>
        <div slOtpInput [attached]="false" length="6"><input slOtpInputControl /></div>
      </div>
    </div>
  `,
})
export class OtpInputDefaults {}
