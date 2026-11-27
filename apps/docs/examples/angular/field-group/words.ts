import { Component } from '@angular/core';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-field-group-words',
  imports: [SlCheckbox, SlFieldGroup, SlFieldGroupLegend, SlStack],
  template: `
    <div slStack [gap]="6">
      <fieldset slFieldGroup necessity="optional" [messages]="{ optional: '(skip if none)' }">
        <legend slFieldGroupLegend>Hazard labels</legend>
        <div slStack [gap]="2">
          <div slCheckbox>Flammable</div>
          <div slCheckbox>Fragile</div>
        </div>
      </fieldset>

      <fieldset slFieldGroup necessity="words" required [messages]="{ required: '(mandatory)' }">
        <legend slFieldGroupLegend>Customs forms</legend>
        <div slStack [gap]="2">
          <div slCheckbox defaultChecked>Commercial invoice</div>
          <div slCheckbox>Certificate of origin</div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupWords {}
