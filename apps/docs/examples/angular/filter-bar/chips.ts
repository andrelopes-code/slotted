import { Component, signal } from '@angular/core';
import { setFilter } from '@slotted/core/filter';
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
  { icon: 'calendar', key: 'due', kind: 'date', label: 'Due date' },
  { icon: 'star', key: 'priority', kind: 'boolean', label: 'Priority' },
];

const VALUE: FilterGroup = {
  join: 'and',
  rules: [
    { field: 'status', filter: setFilter(['paid', 'refunded']) },
    {
      field: 'customer',
      filter: { kind: 'text', join: 'and', conditions: [{ operator: 'contains', value: 'Ernst' }] },
    },
    {
      field: 'amount',
      filter: {
        kind: 'number',
        join: 'and',
        conditions: [{ operator: 'greaterThan', value: 1000 }],
      },
    },
    {
      field: 'priority',
      filter: { kind: 'boolean', join: 'and', conditions: [{ operator: 'is', value: true }] },
    },
  ],
};

@Component({
  selector: 'app-filter-bar-chips',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slFilterBar
        [chipLimit]="2"
        [defaultValue]="value"
        [fields]="fields"
        [(revealed)]="revealed"
      ></div>

      <p slText size="sm" tone="muted">
        {{ revealed() ? 'All four chips are in view.' : 'Two chips are in view, two are folded.' }}
      </p>
    </div>
  `,
})
export class FilterBarChipsExample {
  protected readonly fields = FIELDS;
  protected readonly value = VALUE;
  protected readonly revealed = signal<boolean | undefined>(false);
}
