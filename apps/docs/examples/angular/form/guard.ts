import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-guard',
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
    <form slForm guardUnsaved (formSubmit)="saved.set(true)">
      <div slField>
        <label slFieldLabel>Delivery note</label>
        <div slTextField><input slTextFieldInput name="note" /></div>
      </div>
      <div slFormActions>
        <button slButton type="submit">Save note</button>
      </div>
      @if (saved()) {
        <p slText size="sm" tone="muted">Note saved.</p>
      }
    </form>
  `,
})
export class FormGuard {
  protected readonly saved = signal(false);
}
