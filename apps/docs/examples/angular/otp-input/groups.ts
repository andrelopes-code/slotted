import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-otp-input-groups',
  imports: [SlField, SlFieldLabel, SlOtpInput, SlOtpInputControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Verification code</label>
        <div slOtpInput [groups]="[3, 3]"><input slOtpInputControl /></div>
      </div>
      <div slField>
        <label slFieldLabel>Backup code</label>
        <div slOtpInput attached [groups]="[4, 4]" length="8">
          <input slOtpInputControl [type]="'alphanumeric'" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Dock PIN</label>
        <div slOtpInput attached length="4"><input slOtpInputControl /></div>
      </div>
    </div>
  `,
})
export class OtpInputGroups {}
