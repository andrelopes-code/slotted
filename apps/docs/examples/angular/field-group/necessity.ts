import { Component } from '@angular/core';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-field-group-necessity',
  imports: [SlCheckbox, SlFieldGroup, SlFieldGroupLegend, SlStack],
  template: `
    <div slStack [gap]="6">
      <fieldset slFieldGroup required>
        <legend slFieldGroupLegend>Carriers, mark</legend>
        <div slStack [gap]="2">
          <div slCheckbox defaultChecked>Northwind Freight</div>
          <div slCheckbox>Harbor Express</div>
        </div>
      </fieldset>

      <fieldset slFieldGroup necessity="optional">
        <legend slFieldGroupLegend>Packaging, optional</legend>
        <div slStack [gap]="2">
          <div slCheckbox>Gift-wrap the order</div>
          <div slCheckbox>Include a packing slip</div>
        </div>
      </fieldset>

      <fieldset slFieldGroup necessity="words" required>
        <legend slFieldGroupLegend>Customs forms, words</legend>
        <div slStack [gap]="2">
          <div slCheckbox defaultChecked>Commercial invoice</div>
          <div slCheckbox>Certificate of origin</div>
        </div>
      </fieldset>

      <fieldset slFieldGroup necessity="none" required>
        <legend slFieldGroupLegend>Notifications, none</legend>
        <div slStack [gap]="2">
          <div slCheckbox defaultChecked>Email</div>
          <div slCheckbox>Text message</div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupNecessity {}
