import { Component, computed, signal } from '@angular/core';
import { createFilterGroupPredicate } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { SlFilterBar } from '@slotted/angular/filter-bar';
import type { FilterBarField } from '@slotted/angular/filter-bar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

interface Invoice {
  amount: number;
  customer: string;
  id: string;
  status: string;
}

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const FIELDS: FilterBarField[] = [
  {
    key: 'customer',
    kind: 'set',
    label: 'Customer',
    multiple: false,
    options: [
      { context: 'Germany', group: 'Wholesale', label: 'Alfreds Futterkiste', value: 'alfreds' },
      { context: 'Austria', group: 'Wholesale', label: 'Ernst Handel', value: 'ernst' },
      { context: 'France', group: 'Retail', label: 'Bon app', value: 'bon-app' },
      { context: 'Sweden', group: 'Retail', label: 'Folk och fa HB', value: 'folk' },
      { context: 'United Kingdom', group: 'Retail', label: 'Island Trading', value: 'island' },
    ],
  },
  {
    key: 'status',
    kind: 'set',
    label: 'Status',
    options: [
      { label: 'Paid', value: 'paid' },
      { label: 'Pending', value: 'pending' },
      { label: 'Overdue', value: 'overdue' },
      { label: 'Refunded', value: 'refunded' },
    ],
  },
  {
    key: 'amount',
    kind: 'number',
    label: 'Amount',
    min: 0,
    sheet: { format: (value) => USD.format(Number(value)) },
  },
];

const INVOICES: Invoice[] = [
  { amount: 1240, customer: 'alfreds', id: 'INV-2041', status: 'paid' },
  { amount: 860.5, customer: 'bon-app', id: 'INV-2042', status: 'pending' },
  { amount: 3410.25, customer: 'ernst', id: 'INV-2043', status: 'overdue' },
  { amount: 512, customer: 'folk', id: 'INV-2044', status: 'refunded' },
  { amount: 2088.9, customer: 'island', id: 'INV-2045', status: 'paid' },
  { amount: 975, customer: 'ernst', id: 'INV-2046', status: 'pending' },
];

const read = (row: Invoice, field: string): unknown => row[field as keyof Invoice];

@Component({
  selector: 'app-filter-bar-sheet',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div
        slFilterBar
        presentation="sheet"
        [count]="kept().length"
        [fields]="fields"
        [(value)]="filter"
      ></div>

      <div slStack [gap]="2">
        @for (row of kept(); track row.id) {
          <p slText size="sm">{{ row.id }} - {{ usd(row.amount) }} - {{ row.status }}</p>
        }
      </div>
    </div>
  `,
})
export class FilterBarSheetExample {
  protected readonly fields = FIELDS;
  protected readonly filter = signal<FilterGroup | null | undefined>(null);
  protected readonly kept = computed(() => {
    const keep = createFilterGroupPredicate(this.filter(), read);

    return INVOICES.filter((row) => keep(row));
  });

  protected usd(amount: number): string {
    return USD.format(amount);
  }
}
