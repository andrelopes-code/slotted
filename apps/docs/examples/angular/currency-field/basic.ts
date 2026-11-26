import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';

@Component({
  selector: 'app-currency-field-basic',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldDescription, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Order total</label>
      <div slCurrencyField>
        <input slCurrencyFieldInput currency="USD" defaultValue="1480" min="0" />
      </div>
      <span slFieldDescription>Type digits only. The separator is never typed.</span>
    </div>
  `,
})
export class CurrencyFieldBasic {}
