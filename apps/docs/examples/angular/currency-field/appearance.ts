import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-appearance',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Amount to collect</label>
        <div slCurrencyField appearance="display">
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Refund due</label>
        <div slCurrencyField appearance="display">
          <input slCurrencyFieldInput currency="EUR" locale="de-DE" defaultValue="320" />
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldAppearance {}
