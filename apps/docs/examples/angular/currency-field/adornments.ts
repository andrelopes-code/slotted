import { Component } from '@angular/core';
import {
  SlCurrencyField,
  SlCurrencyFieldEnd,
  SlCurrencyFieldInput,
  SlCurrencyFieldScrub,
  SlCurrencyFieldStart,
} from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-adornments',
  imports: [
    SlCurrencyField,
    SlCurrencyFieldEnd,
    SlCurrencyFieldInput,
    SlCurrencyFieldScrub,
    SlCurrencyFieldStart,
    SlField,
    SlFieldLabel,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Subscription fee</label>
        <div slCurrencyField>
          <span slCurrencyFieldStart>$</span>
          <input
            slCurrencyFieldInput
            currency="USD"
            currencyDisplay="none"
            defaultValue="49"
            min="0"
          />
          <span slCurrencyFieldEnd>per month</span>
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Credit limit</label>
        <div slCurrencyField>
          <span slCurrencyFieldStart><span slCurrencyFieldScrub>$</span></span>
          <input
            slCurrencyFieldInput
            currency="USD"
            currencyDisplay="none"
            defaultValue="2500"
            min="0"
            max="10000"
            step="50"
          />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Reorder budget</label>
        <div slCurrencyField>
          <span slCurrencyFieldStart><span slCurrencyFieldScrub [sensitivity]="4">$</span></span>
          <input
            slCurrencyFieldInput
            currency="USD"
            currencyDisplay="none"
            defaultValue="12000"
            min="0"
            max="50000"
            step="100"
          />
          <span slCurrencyFieldEnd>per quarter</span>
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldAdornments {}
