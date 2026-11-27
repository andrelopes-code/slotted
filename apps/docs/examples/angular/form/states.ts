import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlForm, SlFormActions } from '@slotted/angular/form';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-form-states',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlForm,
    SlFormActions,
    SlStack,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="8">
      <form slForm loading>
        <div slField>
          <label slFieldLabel>Supplier</label>
          <div slTextField>
            <input slTextFieldInput defaultValue="Meridian Packaging" name="supplier" />
          </div>
        </div>
        <div slFormActions>
          <button slButton loading type="submit">Send to supplier</button>
        </div>
      </form>
      <form slForm disabled>
        <div slField disabled>
          <label slFieldLabel>Carrier</label>
          <div slTextField>
            <input slTextFieldInput defaultValue="Harbor Freight Lines" name="carrier" />
          </div>
        </div>
        <div slFormActions>
          <button slButton disabled type="submit">Book carrier</button>
        </div>
      </form>
    </div>
  `,
})
export class FormStates {}
