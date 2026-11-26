import { Component, signal } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

type History = 'push' | 'replace' | 'none';

@Component({
  selector: 'app-table-of-contents-history',
  imports: [SlSegment, SlSegmentedControl, SlStack, SlTableOfContents],
  template: `
    <div slStack [gap]="4">
      <div
        slSegmentedControl
        aria-label="URL update"
        [value]="history()"
        (valueChange)="change($event)"
      >
        <label slSegment value="push">push</label>
        <label slSegment value="replace">replace</label>
        <label slSegment value="none">none</label>
      </div>
      <nav slTableOfContents [history]="history()" [items]="items" label="Account"></nav>
    </div>
  `,
})
export class TableOfContentsHistory {
  protected readonly history = signal<History>('replace');

  protected readonly items = [
    { id: 'route-orders', label: 'Orders' },
    { id: 'route-invoices', label: 'Invoices' },
    { id: 'route-payments', label: 'Payments' },
  ];

  protected change(request: { value: string | undefined }) {
    const next = request.value;
    if (next === 'push' || next === 'replace' || next === 'none') this.history.set(next);
  }
}
