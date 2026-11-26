import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-currency',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Invoice total</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Canadian subsidiary</label>
        <div slCurrencyField>
          <input
            slCurrencyFieldInput
            currency="CAD"
            currencyDisplay="narrowSymbol"
            defaultValue="1480"
          />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Wire fee, Osaka</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="JPY" currencyDisplay="code" defaultValue="1480" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Deposit, Kuwait City</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="KWD" currencyDisplay="name" defaultValue="1.5" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Order total, Berlin</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="EUR" locale="de-DE" defaultValue="1480" />
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldCurrency {}
