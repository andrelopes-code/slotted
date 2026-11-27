import { Component, computed, signal } from '@angular/core';
import { createFilterGroupPredicate, createSearchPredicate } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { SlButton } from '@slotted/angular/button';
import { SlFilterBar, SlFilterBarEnd } from '@slotted/angular/filter-bar';
import type { FilterBarField } from '@slotted/angular/filter-bar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

interface Invoice {
  amount: number;
  customer: string;
  id: string;
  status: string;
}

const STATUSES = [
  { label: 'Paid', value: 'paid' },
  { label: 'Pending', value: 'pending' },
  { label: 'Overdue', value: 'overdue' },
  { label: 'Refunded', value: 'refunded' },
];

const FIELDS: FilterBarField[] = [
  { icon: 'circle', key: 'status', kind: 'set', label: 'Status', options: STATUSES },
  { icon: 'person', key: 'customer', kind: 'text', label: 'Customer' },
  { key: 'amount', kind: 'number', label: 'Amount', min: 0 },
];

const INVOICES: Invoice[] = [
  { amount: 1240, customer: 'Alfreds Futterkiste', id: 'INV-2041', status: 'paid' },
  { amount: 860.5, customer: 'Bon app', id: 'INV-2042', status: 'pending' },
  { amount: 3410.25, customer: 'Ernst Handel', id: 'INV-2043', status: 'overdue' },
  { amount: 512, customer: 'Folk och fa HB', id: 'INV-2044', status: 'refunded' },
  { amount: 2088.9, customer: 'Island Trading', id: 'INV-2045', status: 'paid' },
  { amount: 975, customer: 'Ernst Handel', id: 'INV-2046', status: 'pending' },
  { amount: 4120, customer: 'Alfreds Futterkiste', id: 'INV-2047', status: 'overdue' },
];

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const read = (row: Invoice, field: string): unknown => row[field as keyof Invoice];

@Component({
  selector: 'app-filter-bar-listing',
  imports: [SlButton, SlFilterBar, SlFilterBarEnd, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div
        slFilterBar
        [count]="kept().length"
        [fields]="fields"
        [total]="total"
        [(query)]="query"
        [(value)]="filter"
      >
        <button slButton slFilterBarEnd variant="ghost">Export CSV</button>
      </div>

      <div slStack [gap]="2">
        @for (row of kept(); track row.id) {
          <p slText size="sm">
            {{ row.id }} - {{ row.customer }} - {{ row.status }} - {{ usd(row.amount) }}
          </p>
        }
      </div>
    </div>
  `,
})
export class FilterBarListingExample {
  protected readonly fields = FIELDS;
  protected readonly total = INVOICES.length;
  protected readonly filter = signal<FilterGroup | null | undefined>(null);
  protected readonly query = signal<string | undefined>('');
  protected readonly kept = computed(() => {
    const keep = createFilterGroupPredicate(this.filter(), read);
    const find = createSearchPredicate(this.query() ?? '', read, ['customer', 'id']);

    return INVOICES.filter((row) => keep(row) && find(row));
  });

  protected usd(amount: number): string {
    return USD.format(amount);
  }
}
