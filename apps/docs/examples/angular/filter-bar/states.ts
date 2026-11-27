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
  selector: 'app-filter-bar-states',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <p slText size="sm" tone="muted">disabled</p>
      <div slFilterBar [defaultValue]="value" disabled [fields]="fields"></div>

      <p slText size="sm" tone="muted">loading</p>
      <div
        slFilterBar
        [defaultValue]="value"
        loading
        count="12"
        total="148"
        [fields]="fields"
      ></div>

      <p slText size="sm" tone="muted">read only</p>
      <div slFilterBar [defaultValue]="value" readOnly [fields]="fields"></div>
    </div>
  `,
})
export class FilterBarStatesExample {
  protected readonly fields = FIELDS;
  protected readonly value = VALUE;
}
