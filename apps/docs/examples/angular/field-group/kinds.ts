import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlRadio, SlRadioGroup } from '@slotted/angular/radio-group';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-kinds',
  imports: [
    SlField,
    SlFieldGroup,
    SlFieldGroupLegend,
    SlFieldLabel,
    SlRadio,
    SlRadioGroup,
    SlStack,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="6">
      <fieldset slFieldGroup required>
        <legend slFieldGroupLegend>Delivery speed</legend>
        <div slRadioGroup name="delivery" defaultValue="standard">
          <div slRadio value="standard">Standard, 3 to 5 business days</div>
          <div slRadio value="express">Express, next business day</div>
        </div>
      </fieldset>

      <fieldset slFieldGroup kind="section" required>
        <legend slFieldGroupLegend>Billing contact</legend>
        <div slField>
          <label slFieldLabel>Name</label>
          <div slTextField><input slTextFieldInput defaultValue="Dana Whitfield" /></div>
        </div>
        <div slField>
          <label slFieldLabel>Email</label>
          <div slTextField>
            <input slTextFieldInput type="email" defaultValue="billing&#64;northwind.example" />
          </div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupKinds {}
