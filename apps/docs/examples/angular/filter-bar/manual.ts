import { Component, signal } from '@angular/core';
import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import type { ChangeRequest } from '@slotted/core/state';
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
  rules: [{ field: 'status', filter: setFilter(['pending']) }],
};

@Component({
  selector: 'app-filter-bar-manual',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slFilterBar
        apply="manual"
        [defaultValue]="value"
        [fields]="fields"
        (valueChangeRequest)="handleValueChange($event)"
      ></div>

      <p slText size="sm" tone="muted">
        Rules sent to the server by the last Apply: {{ applied() }}
      </p>
    </div>
  `,
})
export class FilterBarManualExample {
  protected readonly fields = FIELDS;
  protected readonly value = VALUE;
  protected readonly applied = signal(0);

  protected handleValueChange(request: ChangeRequest<FilterGroup | null>) {
    if (request.reason === 'submit') this.applied.set(request.value?.rules.length ?? 0);
  }
}
