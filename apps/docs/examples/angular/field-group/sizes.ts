import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-sizes',
  imports: [
    SlField,
    SlFieldGroup,
    SlFieldGroupLegend,
    SlFieldLabel,
    SlStack,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slStack [gap]="6">
      <fieldset slFieldGroup size="sm" required>
        <legend slFieldGroupLegend>Carrier account, small</legend>
        <div slField>
          <label slFieldLabel>Account number</label>
          <div slTextField><input slTextFieldInput defaultValue="CAR-48213" /></div>
        </div>
      </fieldset>

      <fieldset slFieldGroup size="md" required>
        <legend slFieldGroupLegend>Carrier account, medium</legend>
        <div slField>
          <label slFieldLabel>Account number</label>
          <div slTextField><input slTextFieldInput defaultValue="CAR-48213" /></div>
        </div>
      </fieldset>

      <fieldset slFieldGroup size="lg" required>
        <legend slFieldGroupLegend>Carrier account, large</legend>
        <div slField>
          <label slFieldLabel>Account number</label>
          <div slTextField><input slTextFieldInput defaultValue="CAR-48213" /></div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupSizes {}
