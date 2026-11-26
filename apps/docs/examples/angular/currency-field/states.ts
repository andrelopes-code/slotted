import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-states',
  imports: [
    SlCurrencyField,
    SlCurrencyFieldInput,
    SlField,
    SlFieldDescription,
    SlFieldError,
    SlFieldLabel,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField invalid>
        <label slFieldLabel>Credit note</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="1800" />
        </div>
        <span slFieldError>The credit note exceeds the invoice total.</span>
      </div>
      <div slField readOnly>
        <label slFieldLabel>Invoiced total</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="1480" />
        </div>
        <span slFieldDescription>Locked after the invoice is issued.</span>
      </div>
      <div slField disabled>
        <label slFieldLabel>Paid on account</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="320" />
        </div>
        <span slFieldDescription>Applied by the bank import.</span>
      </div>
    </div>
  `,
})
export class CurrencyFieldStates {}
