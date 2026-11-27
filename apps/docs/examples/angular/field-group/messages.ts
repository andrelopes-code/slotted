import { Component } from '@angular/core';
import { SlCheckbox } from '@slotted/angular/checkbox';
import {
  SlFieldGroup,
  SlFieldGroupDescription,
  SlFieldGroupError,
  SlFieldGroupLegend,
} from '@slotted/angular/field-group';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-field-group-messages',
  imports: [
    SlCheckbox,
    SlFieldGroup,
    SlFieldGroupDescription,
    SlFieldGroupError,
    SlFieldGroupLegend,
    SlStack,
  ],
  template: `
    <div slStack [gap]="6">
      <fieldset slFieldGroup invalid required>
        <legend slFieldGroupLegend>Alert channels</legend>
        <span slFieldGroupDescription>Where low-stock alerts are sent.</span>
        <span slFieldGroupError>Select at least one channel.</span>
        <div slStack [gap]="2">
          <div slCheckbox>Email</div>
          <div slCheckbox>Text message</div>
        </div>
      </fieldset>

      <fieldset slFieldGroup>
        <legend slFieldGroupLegend>Reorder policy</legend>
        <span slFieldGroupDescription tone="warning" mark="glyph">
          Changes apply to every warehouse at the next count.
        </span>
        <div slStack [gap]="2">
          <div slCheckbox defaultChecked>Reorder at the minimum level</div>
          <div slCheckbox>Reorder in full pallets</div>
        </div>
      </fieldset>
    </div>
  `,
})
export class FieldGroupMessages {}
