import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import type { CountryCode } from '@slotted/core/phone';
import * as flags from 'country-flag-icons/string/3x2';

@Component({
  selector: 'app-phone-field-paste',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlPhoneField],
  template: `
    <div slField>
      <label slFieldLabel>Supplier phone</label>
      <sl-phone-field [(country)]="country" [flags]="flags" [(value)]="phone" />
      <span slFieldDescription>
        Paste +44 20 7946 0958 or 0049 30 123456. Now {{ country() }}, {{ phone() || 'no number' }}.
      </span>
    </div>
  `,
})
export class PhoneFieldPaste {
  protected readonly flags = flags;
  protected readonly country = signal<CountryCode>('BR');
  protected readonly phone = signal('');
}
