import { Component, signal } from '@angular/core';
import type { FilterDescriptor, FilterGroup } from '@slotted/core/filter';
import { SlFilterBar, SlFilterBarSheetEditor } from '@slotted/angular/filter-bar';
import type { FilterBarField } from '@slotted/angular/filter-bar';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

/** The day the invoices are read on. */
const TODAY = '2026-09-30';

const PERIODS = { month: '2026-09-01', quarter: '2026-07-01', week: '2026-09-24' } as const;

const DAY = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const FIELDS: FilterBarField[] = [
  {
    key: 'issued',
    kind: 'date',
    label: 'Issued',
    sheet: { format: (value) => DAY.format(new Date(`${String(value)}T00:00:00Z`)) },
  },
];

@Component({
  selector: 'app-filter-bar-sheet-editor',
  imports: [SlFilterBar, SlFilterBarSheetEditor, SlSegment, SlSegmentedControl, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slFilterBar presentation="sheet" [fields]="fields" [(value)]="filter">
        <ng-template slFilterBarSheetEditor="issued" let-value="value" let-set="set">
          <div
            slSegmentedControl
            aria-label="Issued"
            [value]="periodOf(value)"
            (valueChange)="set(issuedSince($event.value))"
          >
            <label slSegment value="week">This week</label>
            <label slSegment value="month">This month</label>
            <label slSegment value="quarter">This quarter</label>
          </div>
        </ng-template>
      </div>

      <p slText size="sm" tone="muted">
        {{ filter() ? stringify(filter()!.rules[0]) : 'No period chosen' }}
      </p>
    </div>
  `,
})
export class FilterBarSheetEditorExample {
  protected readonly fields = FIELDS;
  protected readonly filter = signal<FilterGroup | null | undefined>(null);

  protected issuedSince(period: string | undefined): FilterDescriptor | null {
    const from = PERIODS[period as keyof typeof PERIODS];

    return from
      ? {
          conditions: [{ end: TODAY, operator: 'between', value: from }],
          join: 'and',
          kind: 'date',
        }
      : null;
  }

  protected periodOf(value: FilterDescriptor | null): string | undefined {
    const from = value?.conditions[0]?.value;

    return Object.keys(PERIODS).find((key) => PERIODS[key as keyof typeof PERIODS] === from);
  }

  protected stringify(rule: unknown): string {
    return JSON.stringify(rule);
  }
}
