import { Component } from '@angular/core';
import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { SlButton } from '@slotted/angular/button';
import { SlFilterBar } from '@slotted/angular/filter-bar';
import type { FilterBarField } from '@slotted/angular/filter-bar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';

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
    { field: 'status', filter: setFilter(['overdue']) },
    {
      join: 'or',
      rules: [
        {
          field: 'amount',
          filter: {
            kind: 'number',
            join: 'and',
            conditions: [{ operator: 'greaterThan', value: 5000 }],
          },
        },
        {
          field: 'priority',
          filter: { kind: 'boolean', join: 'and', conditions: [{ operator: 'is', value: true }] },
        },
      ],
    },
  ],
};

@Component({
  selector: 'app-filter-bar-groups',
  imports: [SlButton, SlFilterBar, SlInline, SlStack],
  template: `
    <div slStack [gap]="3">
      <div slFilterBar #bar="slFilterBar" [defaultValue]="value" [fields]="fields"></div>

      <div slInline>
        <button slButton (click)="bar.openBuilder()">Open the builder</button>
      </div>
    </div>
  `,
})
export class FilterBarGroupsExample {
  protected readonly fields = FIELDS;
  protected readonly value = VALUE;
}
