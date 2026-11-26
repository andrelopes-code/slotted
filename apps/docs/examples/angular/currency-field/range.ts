import { Component } from '@angular/core';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-currency-field-range',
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
        <label slFieldLabel>Coupon value, blur</label>
        <div slCurrencyField>
          <input
            slCurrencyFieldInput
            currency="USD"
            defaultValue="0"
            min="0"
            max="100"
            clamp="blur"
          />
        </div>
        <span slFieldDescription>Type 15000, then leave: $150.00 returns to $100.00.</span>
      </div>
      <div slField>
        <label slFieldLabel>Coupon value, strict</label>
        <div slCurrencyField>
          <input
            slCurrencyFieldInput
            currency="USD"
            defaultValue="0"
            min="0"
            max="100"
            clamp="strict"
          />
        </div>
        <span slFieldDescription>Type 15000: the digit past $100.00 is refused.</span>
      </div>
      <div slField>
        <label slFieldLabel>Coupon value, none</label>
        <div slCurrencyField>
          <input
            slCurrencyFieldInput
            currency="USD"
            defaultValue="0"
            min="0"
            max="100"
            clamp="none"
          />
        </div>
        <span slFieldDescription>Type 15000: $150.00 stays and the control is invalid.</span>
      </div>
      <div slField>
        <label slFieldLabel>Credit note</label>
        <div slCurrencyField>
          <input slCurrencyFieldInput currency="USD" defaultValue="-250" min="-1000" />
        </div>
        <span slFieldDescription>Press - or + to set the sign.</span>
      </div>
    </div>
  `,
})
export class CurrencyFieldRange {}
