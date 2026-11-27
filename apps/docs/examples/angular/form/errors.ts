import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-errors',
  imports: [
    SlButton,
    SlField,
    SlFieldError,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <form
      slForm
      [errors]="errors()"
      (errorsChange)="errors.set($event.value)"
      (formSubmit)="submit($event)"
    >
      <div slField>
        <label slFieldLabel>Product</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="WH-4412 Pallet wrap" name="product" readOnly />
        </div>
      </div>
      <div slField [invalid]="errors()['quantity'] === undefined ? undefined : true">
        <label slFieldLabel>Quantity</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="800" inputMode="numeric" name="quantity" />
        </div>
        <span slFieldError>{{ errors()['quantity']?.[0] }}</span>
      </div>
      <div slFormActions>
        <button slButton type="submit">Reserve stock</button>
      </div>
      @if (created()) {
        <p slText size="sm" tone="muted">Stock reserved.</p>
      }
    </form>
  `,
})
export class FormErrorsExample {
  protected readonly errors = signal<Record<string, readonly string[]>>({});
  protected readonly created = signal(false);

  protected submit(request: {
    values: Record<string, unknown>;
    errors: (errors: Record<string, string>) => void;
  }) {
    if (Number(request.values['quantity']) > 500) {
      request.errors({ quantity: 'Only 500 units of WH-4412 are in stock at Rotterdam.' });
      return;
    }
    this.created.set(true);
  }
}
