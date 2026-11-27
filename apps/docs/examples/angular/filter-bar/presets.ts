import { Component, signal } from '@angular/core';
import { setFilter } from '@slotted/core/filter';
import { SlFilterBar } from '@slotted/angular/filter-bar';
import type { FilterBarField, FilterBarPreset } from '@slotted/angular/filter-bar';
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

const VIEWS: FilterBarPreset[] = [
  {
    key: 'overdue',
    label: 'Overdue invoices',
    value: {
      join: 'and',
      rules: [{ field: 'status', filter: setFilter(['overdue']) }],
    },
  },
  {
    key: 'large',
    label: 'Open over $1,000',
    value: {
      join: 'and',
      rules: [
        { field: 'status', filter: setFilter(['pending', 'overdue']) },
        {
          field: 'amount',
          filter: {
            kind: 'number',
            join: 'and',
            conditions: [{ operator: 'greaterThan', value: 1000 }],
          },
        },
      ],
    },
  },
];

@Component({
  selector: 'app-filter-bar-presets',
  imports: [SlFilterBar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slFilterBar
        [fields]="fields"
        [(preset)]="view"
        [presets]="views"
        savePresetEnabled
        (savePreset)="saved.set(saved() + 1)"
      ></div>

      <p slText size="sm" tone="muted">
        Current view: {{ view() ?? 'none' }}. Save requests: {{ saved() }}.
      </p>
    </div>
  `,
})
export class FilterBarPresetsExample {
  protected readonly fields = FIELDS;
  protected readonly views = VIEWS;
  protected readonly view = signal<string | null | undefined>(null);
  protected readonly saved = signal(0);
}
