import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-field-group-orientation',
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
      <fieldset slFieldGroup>
        <legend slFieldGroupLegend>Pickup contact</legend>
        <div slField>
          <label slFieldLabel>Name</label>
          <div slTextField><input slTextFieldInput defaultValue="Marcus Bell" /></div>
        </div>
        <div slField>
          <label slFieldLabel>Phone</label>
          <div slTextField><input slTextFieldInput type="tel" defaultValue="206 555 0142" /></div>
        </div>
      </fieldset>

      <fieldset slFieldGroup orientation="horizontal">
        <legend slFieldGroupLegend>Contract term</legend>
        <div slField>
          <label slFieldLabel>Start</label>
          <div slTextField><input slTextFieldInput type="date" defaultValue="2026-03-01" /></div>
        </div>
        <div slField>
          <label slFieldLabel>End</label>
          <div slTextField><input slTextFieldInput type="date" defaultValue="2027-02-28" /></div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupOrientation {}
