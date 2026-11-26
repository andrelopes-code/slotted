import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-variants',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Freight</label>
        <div slCurrencyField variant="outline">
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Handling</label>
        <div slCurrencyField variant="subtle">
          <input slCurrencyFieldInput currency="USD" defaultValue="320" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Insurance</label>
        <div slCurrencyField variant="plain">
          <input slCurrencyFieldInput currency="USD" defaultValue="95.5" />
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldVariants {}
