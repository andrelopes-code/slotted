import { Component, computed, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { cpfCnpjMask, isValidCnpj, isValidCpf } from '@slotted/core/mask';

@Component({
  selector: 'app-text-field-mask-document',
  imports: [SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlTextField, SlTextFieldInput],
  template: `
    <div slField [invalid]="(complete() && !valid()) || undefined">
      <label slFieldLabel>Customer document</label>
      <div slTextField mono>
        <input slTextFieldInput [mask]="cpfCnpjMask" [(value)]="taxId" />
      </div>
      <span slFieldDescription>CPF or CNPJ, letters included. Reading as {{ kind() }}.</span>
      <span slFieldError live="polite" reserve>{{
        complete() && !valid() ? 'This ' + kind() + ' does not pass its check digits.' : ''
      }}</span>
    </div>
  `,
})
export class TextFieldMaskDocument {
  protected readonly cpfCnpjMask = cpfCnpjMask;
  protected readonly taxId = signal('12ABC34501DE35');
  protected readonly kind = computed(() =>
    this.taxId().length > 11 || /[A-Z]/.test(this.taxId()) ? 'CNPJ' : 'CPF',
  );
  protected readonly complete = computed(
    () => this.taxId().length === (this.kind() === 'CNPJ' ? 14 : 11),
  );
  protected readonly valid = computed(() =>
    this.kind() === 'CNPJ' ? isValidCnpj(this.taxId()) : isValidCpf(this.taxId()),
  );
}
