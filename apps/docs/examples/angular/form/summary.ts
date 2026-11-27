import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-form-summary',
  imports: [SlButton, SlField, SlFieldLabel, SlForm, SlFormActions, SlTextField, SlTextFieldInput],
  template: `
    <form
      slForm
      [messages]="{ summaryTitle: 'Purchase order not sent' }"
      summaryDescription="Complete these fields. The order stays a draft until then."
    >
      <div slField>
        <label slFieldLabel>Supplier</label>
        <div slTextField><input slTextFieldInput name="supplier" required /></div>
      </div>
      <div slField>
        <label slFieldLabel>Delivery warehouse</label>
        <div slTextField><input slTextFieldInput name="warehouse" required /></div>
      </div>
      <div slFormActions>
        <button slButton type="submit">Send purchase order</button>
      </div>
    </form>
  `,
})
export class FormSummaryExample {}
