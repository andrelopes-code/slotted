import { Component, computed, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-transfer-reorder',
  imports: [SlStack, SlText, SlTransfer],
  template: `
    <div slStack [gap]="4">
      <div
        slTransfer
        aria-label="Dashboard widgets"
        reorderable
        [items]="widgets"
        [messages]="{ target: 'On the dashboard' }"
        [searchable]="false"
        [selectAll]="false"
        [(targetKeys)]="shown"
      ></div>
      <p slText size="sm" tone="muted">Drawn in this order: {{ labels() }}.</p>
    </div>
  `,
})
export class TransferReorder {
  protected readonly widgets: TransferItem[] = [
    { key: 'revenue', label: 'Revenue', description: 'Month to date, against target' },
    { key: 'orders', label: 'Orders', description: 'Placed today, by channel' },
    { key: 'stock', label: 'Low stock', description: 'Products below the reorder point' },
    { key: 'returns', label: 'Returns', description: 'Open return requests by age' },
    { key: 'fulfillment', label: 'Fulfillment time', description: 'Paid to shipped, median' },
    { key: 'shipping', label: 'Shipping cost', description: 'Per order, by carrier' },
    { key: 'reviews', label: 'Customer reviews', description: 'Average rating, last 30 days' },
  ];
  protected readonly shown = signal<readonly string[] | undefined>(['revenue', 'orders', 'stock']);
  protected readonly labels = computed(() =>
    (this.shown() ?? [])
      .map((key) => this.widgets.find((widget) => widget.key === key)?.label ?? key)
      .join(', '),
  );
}
