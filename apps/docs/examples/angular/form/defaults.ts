import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { provideFormDefaults, SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-form-defaults',
  imports: [SlButton, SlField, SlFieldLabel, SlForm, SlFormActions, SlTextField, SlTextFieldInput],
  providers: [provideFormDefaults({ align: 'between', errorFocus: 'control', validate: 'blur' })],
  template: `
    <form slForm>
      <div slField>
        <label slFieldLabel>Supplier</label>
        <div slTextField><input slTextFieldInput name="supplier" required /></div>
      </div>
      <div slField>
        <label slFieldLabel>Contact email</label>
        <div slTextField><input slTextFieldInput name="email" required type="email" /></div>
      </div>
      <div slFormActions>
        <button slButton tone="secondary" type="reset" variant="ghost">Clear form</button>
        <button slButton type="submit">Create purchase order</button>
      </div>
    </form>
  `,
})
export class FormDefaults {}
