import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions, SlFormAside } from '@slotted/angular/form';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-form-aside',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlFormAside,
    SlHeading,
    SlStack,
    SlText,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <form slForm>
      <div slField>
        <label slFieldLabel>Supplier</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="Meridian Packaging" name="supplier" required />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Pallets</label>
        <div slTextField>
          <input slTextFieldInput defaultValue="12" inputMode="numeric" name="pallets" required />
        </div>
      </div>
      <div slFormAside>
        <div slStack [gap]="2">
          <h3 slHeading size="sm">Order summary</h3>
          <p slText size="sm">12 pallets of cartons from Meridian Packaging</p>
          <p slText size="sm">Delivery to Rotterdam on Tuesday</p>
          <p slText size="sm" weight="semibold">Total 4,860.00 USD</p>
        </div>
      </div>
      <div slFormActions>
        <button slButton type="submit">Create purchase order</button>
      </div>
    </form>
  `,
})
export class FormAsideExample {}
