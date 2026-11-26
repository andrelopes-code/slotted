import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-steppers',
  imports: [SlCurrencyField, SlCurrencyFieldInput, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Price per case</label>
        <div slCurrencyField stepper="stacked">
          <input slCurrencyFieldInput currency="USD" defaultValue="25" min="0" step="0.5" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Deposit</label>
        <div slCurrencyField stepper="split">
          <input slCurrencyFieldInput currency="USD" defaultValue="25" min="0" max="100" step="5" />
        </div>
      </div>
      <div slField>
        <label slFieldLabel>Invoice total</label>
        <div slCurrencyField stepper="none">
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
      </div>
    </div>
  `,
})
export class CurrencyFieldSteppers {}
