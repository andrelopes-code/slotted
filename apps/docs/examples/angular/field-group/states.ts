import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import {
  SlFieldGroup,
  SlFieldGroupDescription,
  SlFieldGroupLegend,
} from '@slotted/angular/field-group';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-states',
  imports: [
    SlField,
    SlFieldGroup,
    SlFieldGroupDescription,
    SlFieldGroupLegend,
    SlFieldLabel,
    SlStack,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="6">
      <fieldset slFieldGroup disabled>
        <legend slFieldGroupLegend>Automatic payout</legend>
        <span slFieldGroupDescription>Available once a bank account is registered.</span>
        <div slField>
          <label slFieldLabel>Payout day</label>
          <div slTextField><input slTextFieldInput defaultValue="5" /></div>
        </div>
        <div slField>
          <label slFieldLabel>Minimum amount</label>
          <div slTextField><input slTextFieldInput defaultValue="$250.00" /></div>
        </div>
      </fieldset>

      <fieldset slFieldGroup readOnly>
        <legend slFieldGroupLegend>Carrier account</legend>
        <span slFieldGroupDescription>Set by the carrier contract.</span>
        <div slField>
          <label slFieldLabel>Account number</label>
          <div slTextField><input slTextFieldInput defaultValue="CAR-48213" /></div>
        </div>
        <div slField>
          <label slFieldLabel>Region</label>
          <div slTextField><input slTextFieldInput defaultValue="US West" /></div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupStates {}
