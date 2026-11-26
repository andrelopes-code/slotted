import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-sizes',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slCurrencyField size="sm">
        <input slCurrencyFieldInput currency="USD" defaultValue="89.9" aria-label="Unit price" />
      </div>
      <div slCurrencyField size="md">
        <input slCurrencyFieldInput currency="USD" defaultValue="1480" aria-label="Order total" />
      </div>
      <div slCurrencyField size="lg">
        <input
          slCurrencyFieldInput
          currency="USD"
          defaultValue="24900"
          aria-label="Annual contract"
        />
      </div>
      <div slField size="sm">
        <label slFieldLabel>Handling fee</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="12" />
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldSizes {}
