import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import type { FormValidate } from '@slotted/angular/form';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-validation',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlSegment,
    SlSegmentedControl,
    SlStack,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="5">
      <div
        slSegmentedControl
        aria-label="Validation policy"
        [value]="validate()"
        (valueChange)="change($event)"
      >
        <label slSegment value="submit">submit</label>
        <label slSegment value="blur">blur</label>
        <label slSegment value="change">change</label>
        <label slSegment value="none">none</label>
      </div>
      <form slForm [validate]="validate()" (formSubmit)="created.set(true)">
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
    </div>
  `,
})
export class FormValidation {
  protected readonly validate = signal<FormValidate>('submit');
  protected readonly created = signal(false);

  protected change(request: { value: string | undefined }) {
    this.validate.set((request.value ?? 'submit') as FormValidate);
  }
}
