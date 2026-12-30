import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCurrencyField, SlCurrencyFieldInput } from '@slotted/angular/currency-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';

interface Charge {
  minorUnits: number | null;
  value: number | null;
}

@Component({
  selector: 'app-currency-field-controlled',
  imports: [
    SlButton,
    SlCurrencyField,
    SlCurrencyFieldInput,
    SlField,
    SlFieldLabel,
    SlInline,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Amount to charge</label>
        <div slCurrencyField>
          <input
            slCurrencyFieldInput
            allowEmpty
            currency="USD"
            min="0"
            [value]="charge().value"
            (valueChangeRequest)="
              charge.set({ minorUnits: $event.minorUnits, value: $event.value })
            "
          />
        </div>
      </div>
      <div slInline [gap]="3" justify="between">
        <span>{{ summary() }}</span>
        <button
          slButton
          variant="outline"
          [disabled]="charge().value === null"
          (click)="charge.set({ minorUnits: null, value: null })"
        >
          Clear
        </button>
      </div>
    </div>
  `,
})
export class CurrencyFieldControlled {
  readonly charge = signal<Charge>({ minorUnits: 148050, value: 1480.5 });
  readonly summary = computed(() => {
    const { minorUnits } = this.charge();
    return minorUnits === null ? 'Nothing to charge' : `Gateway amount: ${minorUnits}`;
  });
}
