import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-basic',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <form slForm (formSubmit)="created.set(true)">
      <div slField>
        <label slFieldLabel>Supplier</label>
        <div slTextField><input slTextFieldInput name="supplier" required /></div>
      </div>
      <div slField>
        <label slFieldLabel>Contact email</label>
        <div slTextField><input slTextFieldInput name="email" required type="email" /></div>
      </div>
      <div slFormActions>
        <button slButton type="submit">Create purchase order</button>
      </div>
      @if (created()) {
        <p slText size="sm" tone="muted">Purchase order PO-2041 created.</p>
      }
    </form>
  `,
})
export class FormBasic {
  protected readonly created = signal(false);
}
