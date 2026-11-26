import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlOtpInput, SlOtpInputControl } from '@slotted/angular/otp-input';
import { SlStack } from '@slotted/angular/stack';

const HINT = 'Letters and digits only. The printed G- prefix is dropped.';

@Component({
  selector: 'app-otp-input-types',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlOtpInput, SlOtpInputControl, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Backup code</label>
        <div slOtpInput length="8"><input slOtpInputControl [type]="'alphanumeric'" /></div>
      </div>
      <div slField>
        <label slFieldLabel>Scanner pairing code</label>
        <div slOtpInput><input slOtpInputControl [pattern]="hex" /></div>
        <span slFieldDescription>Hexadecimal characters only.</span>
      </div>
      <div slField>
        <label slFieldLabel>Printed backup code</label>
        <div slOtpInput length="8">
          <input
            slOtpInputControl
            [type]="'alphanumeric'"
            [transform]="stripPrefix"
            (rejected)="hint.set('“' + $event.text + '” is not part of the code.')"
          />
        </div>
        <span slFieldDescription>{{ hint() }}</span>
      </div>
    </div>
  `,
})
export class OtpInputTypes {
  readonly hex = /[0-9a-f]/i;
  readonly hint = signal(HINT);
  readonly stripPrefix = (text: string) => text.replace(/^G-/i, '').toUpperCase();
}
