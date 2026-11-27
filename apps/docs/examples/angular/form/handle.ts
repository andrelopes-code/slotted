import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-form-handle',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlInline,
    SlStack,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="5">
      <form slForm #order="slForm">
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
      </form>
      <div slInline [gap]="3">
        <button slButton variant="outline" (click)="order.validateNow()">Check fields</button>
        <button slButton variant="outline" (click)="order.focusFirstError()">
          Go to first error
        </button>
        <button slButton tone="secondary" variant="ghost" (click)="order.reset()">Reset</button>
      </div>
    </div>
  `,
})
export class FormHandleExample {}
