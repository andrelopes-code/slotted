import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { SlFilterBar } from '@slotted/angular/filter-bar';
import type { FilterBarField, FilterBarFieldStatus } from '@slotted/angular/filter-bar';

const CARRIERS = [
  { label: 'DHL Express', value: 'dhl' },
  { label: 'FedEx Ground', value: 'fedex' },
  { label: 'UPS Standard', value: 'ups' },
  { label: 'USPS Priority', value: 'usps' },
];

@Component({
  selector: 'app-filter-bar-sheet-status',
  imports: [SlFilterBar],
  template: `<div slFilterBar presentation="sheet" [fields]="fields()"></div>`,
})
export class FilterBarSheetStatusExample {
  private readonly status = signal<FilterBarFieldStatus>('loading');
  private timer: ReturnType<typeof setTimeout>;

  protected readonly fields = computed<FilterBarField[]>(() => [
    {
      key: 'carrier',
      kind: 'set',
      label: 'Carrier',
      onRetry: () => this.retry(),
      options: this.status() === 'ready' ? CARRIERS : [],
      status: this.status(),
    },
  ]);

  constructor() {
    /* The first request fails after a moment; Try again succeeds. */
    this.timer = setTimeout(() => this.status.set('error'), 1200);
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  private retry() {
    this.status.set('loading');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.status.set('ready'), 1200);
  }
}
