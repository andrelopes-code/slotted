import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-brazil',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlPhoneField],
  template: `
    <div slField>
      <label slFieldLabel>Driver phone</label>
      <sl-phone-field [flags]="flags" [(value)]="phone" />
      <span slFieldDescription>Saved as {{ phone() || 'nothing' }}.</span>
    </div>
  `,
})
export class PhoneFieldBrazil {
  protected readonly flags = flags;
  protected readonly phone = signal('+5511987654321');
}
