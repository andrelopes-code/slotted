import { Component } from '@angular/core';
import { SlFieldGroup, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlRadio, SlRadioGroup } from '@slotted/angular/radio-group';
import { SlHeading } from '@slotted/angular/typography';

@Component({
  selector: 'app-field-group-heading',
  imports: [SlFieldGroup, SlFieldGroupLegend, SlHeading, SlRadio, SlRadioGroup],
  template: `
    <fieldset slFieldGroup required necessity="words">
      <legend slFieldGroupLegend>
        <h2 slHeading size="md">Where does the return ship from?</h2>
      </legend>
      <div slRadioGroup name="origin" defaultValue="seattle">
        <div slRadio value="seattle">Seattle warehouse</div>
        <div slRadio value="reno">Reno warehouse</div>
        <div slRadio value="customer">The customer’s address</div>
      </div>
    </fieldset>
  `,
})
export class FieldGroupHeading {}
