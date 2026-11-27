import { Component, computed, signal } from '@angular/core';
import { toFilterBarParams } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { SlFilterBar } from '@slotted/angular/filter-bar';
import type { FilterBarField } from '@slotted/angular/filter-bar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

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

@Component({
  selector: 'app-filter-bar-query',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slFilterBar
        [fields]="fields"
        queryDelay="120"
        shortcut="/"
        [(query)]="query"
        [(value)]="filter"
      ></div>

      <p slText size="sm" tone="muted">Query string: {{ params() === '' ? 'empty' : params() }}</p>
    </div>
  `,
})
export class FilterBarQueryExample {
  protected readonly fields = FIELDS;
  protected readonly filter = signal<FilterGroup | null | undefined>(null);
  protected readonly query = signal<string | undefined>('');
  protected readonly params = computed(() =>
    toFilterBarParams({ filter: this.filter() ?? null, query: this.query() ?? '' }).toString(),
  );
}
