import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-alignment',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Freight</label>
        <div slCurrencyField align="end">
          <input slCurrencyFieldInput currency="USD" defaultValue="12.5" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Order total</label>
        <div slCurrencyField align="end">
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Payment on account</label>
        <div slCurrencyField align="start">
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldAlignment {}
