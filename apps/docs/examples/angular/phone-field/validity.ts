import { Component, computed, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlPhoneField } from '@slotted/angular/phone-field';
import { phoneValidity } from '@slotted/core/phone';
import * as flags from 'country-flag-icons/string/3x2';

const ERRORS = {
  empty: '',
  incomplete: '',
  possible: 'No carrier uses numbers that start like this.',
  valid: '',
  invalid: 'This is not a phone number in the chosen country.',
};

@Component({
  selector: 'app-phone-field-validity',
  imports: [SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlPhoneField],
  template: `
    <div slField [invalid]="error() !== '' || undefined">
      <label slFieldLabel>Billing contact</label>
      <sl-phone-field [flags]="flags" [(value)]="phone" />
      <span slFieldDescription>Checked against the numbering plan: {{ validity() }}.</span>
      <span slFieldError live="polite" reserve>{{ error() }}</span>
    </div>
  `,
})
export class PhoneFieldValidity {
  protected readonly flags = flags;
  protected readonly phone = signal('+12005550123');
  protected readonly validity = computed(() => phoneValidity(this.phone()));
  protected readonly error = computed(() => ERRORS[this.validity()]);
}
