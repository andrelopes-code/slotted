import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import {
  SlFieldGroup,
  SlFieldGroupDescription,
  SlFieldGroupLegend,
} from '@slotted/angular/field-group';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-basic',
  imports: [
    SlField,
    SlFieldGroup,
    SlFieldGroupDescription,
    SlFieldGroupLegend,
    SlFieldLabel,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <fieldset slFieldGroup>
      <legend slFieldGroupLegend>Shipping address</legend>
      <span slFieldGroupDescription>Where the carrier delivers the order.</span>
      <div slField>
        <label slFieldLabel>Street</label>
        <div slTextField><input slTextFieldInput defaultValue="1200 Harbor Way" /></div>
      </div>
      <div slField>
        <label slFieldLabel>City</label>
        <div slTextField><input slTextFieldInput defaultValue="Seattle" /></div>
      </div>
      <div slField>
        <label slFieldLabel>ZIP code</label>
        <div slTextField><input slTextFieldInput defaultValue="98101" /></div>
      </div>
    </fieldset>
  `,
})
export class FieldGroupBasic {}
