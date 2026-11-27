import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-nested',
  imports: [SlField, SlFieldGroup, SlFieldGroupLegend, SlFieldLabel, SlTextField, SlTextFieldInput],
  template: `
    <fieldset slFieldGroup kind="section" size="sm" required>
      <legend slFieldGroupLegend>Supplier contract</legend>
      <div slField required>
        <label slFieldLabel>Supplier</label>
        <div slTextField><input slTextFieldInput defaultValue="Harbor Provisions" /></div>
      </div>
      <fieldset slFieldGroup necessity="none" orientation="horizontal">
        <legend slFieldGroupLegend>Term</legend>
        <div slField>
          <label slFieldLabel>Start</label>
          <div slTextField><input slTextFieldInput type="date" defaultValue="2026-03-01" /></div>
        </div>
        <div slField>
          <label slFieldLabel>End</label>
          <div slTextField><input slTextFieldInput type="date" defaultValue="2027-02-28" /></div>
        </div>
      </fieldset>
    </fieldset>
  `,
})
export class FieldGroupNested {}
