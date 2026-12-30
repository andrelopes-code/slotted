import { Component, computed, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { cpfMask, isValidCpf } from '@slotted/core/mask';

@Component({
  selector: 'app-text-field-mask-cpf',
  imports: [SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlTextField, SlTextFieldInput],
  template: `
    <div slField [invalid]="invalid() || undefined">
      <label slFieldLabel>Taxpayer CPF</label>
      <div slTextField mono>
        <input slTextFieldInput maskGuide [mask]="cpfMask" [(value)]="cpf" />
      </div>
      <span slFieldDescription>11 digits, as 000.000.000-00.</span>
      <span slFieldError live="polite" reserve>{{
        invalid() ? 'The check digits do not match. Review the last two digits.' : ''
      }}</span>
    </div>
  `,
})
export class TextFieldMaskCpf {
  protected readonly cpfMask = cpfMask;
  protected readonly cpf = signal('');
  protected readonly invalid = computed(() => this.cpf().length === 11 && !isValidCpf(this.cpf()));
}
