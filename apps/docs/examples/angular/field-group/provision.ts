import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-provision',
  imports: [SlField, SlFieldGroup, SlFieldGroupLegend, SlFieldLabel, SlTextField, SlTextFieldInput],
  template: `
    <fieldset slFieldGroup size="sm" labelPlacement="side">
      <legend slFieldGroupLegend>Pallet dimensions</legend>
      <div slField>
        <label slFieldLabel>Length, cm</label>
        <div slTextField><input slTextFieldInput defaultValue="120" /></div>
      </div>
      <div slField>
        <label slFieldLabel>Width, cm</label>
        <div slTextField><input slTextFieldInput defaultValue="80" /></div>
      </div>
      <div slField size="lg">
        <label slFieldLabel>Weight, kg</label>
        <div slTextField><input slTextFieldInput defaultValue="640" /></div>
      </div>
    </fieldset>
  `,
})
export class FieldGroupProvision {}
