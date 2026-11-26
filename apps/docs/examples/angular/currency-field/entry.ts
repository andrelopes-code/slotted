import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-entry',
  imports: [
    SlCurrencyField,
    SlCurrencyFieldInput,
    SlField,
    SlFieldDescription,
    SlFieldLabel,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Freight, typed from the cent</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="0" entry="cents" />
        </div>
        <span slFieldDescription>Type 1234 and the digits shift left: $12.34.</span>
      </div>
      <div slField>
        <label slFieldLabel>Quote, typed as text</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="480.5" entry="natural" />
        </div>
        <span slFieldDescription>The separator is typed. Grouping follows each keystroke.</span>
      </div>
      <div slField>
        <label slFieldLabel>Quote, grouped on commit</label>
        <div slCurrencyField>
          <input
            slCurrencyFieldInput
            currency="USD"
            defaultValue="1250"
            entry="natural"
            formatOn="commit"
          />
        </div>
        <span slFieldDescription>The text stays as typed until blur, Enter or a step.</span>
      </div>
    </div>
  `,
})
export class CurrencyFieldEntry {}
