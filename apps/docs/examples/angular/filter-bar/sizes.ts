import { Component } from '@angular/core';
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
  rules: [{ field: 'status', filter: setFilter(['overdue']) }],
};

@Component({
  selector: 'app-filter-bar-sizes',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <p slText size="sm" tone="muted">sm</p>
      <div slFilterBar [defaultValue]="value" [fields]="fields" size="sm"></div>

      <p slText size="sm" tone="muted">md</p>
      <div slFilterBar [defaultValue]="value" [fields]="fields" size="md"></div>

      <p slText size="sm" tone="muted">lg</p>
      <div slFilterBar [defaultValue]="value" [fields]="fields" size="lg"></div>
    </div>
  `,
})
export class FilterBarSizesExample {
  protected readonly fields = FIELDS;
  protected readonly value = VALUE;
}
