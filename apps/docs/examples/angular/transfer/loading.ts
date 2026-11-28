import { Component, signal } from '@angular/core';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';

const CUSTOMERS = ['Ridgeline Outfitters', 'Harbor & Pine', 'Meridian Home', 'Copper Kettle Co.'];
const PAGE_SIZE = 10;
const TOTAL = 40;

const orderAt = (index: number): TransferItem => ({
  key: `ORD-${1001 + index}`,
  label: `Order ${1001 + index}`,
  description: CUSTOMERS[index % CUSTOMERS.length] ?? '',
});

/** Stands in for the request that reads the next page of orders. */
const fetchOrders = (from: number) =>
  new Promise<TransferItem[]>((resolve) => {
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, i) => orderAt(from + i))), 1200);
  });

@Component({
  selector: 'app-transfer-loading',
  imports: [SlTransfer],
  template: `
    <div
      slTransfer
      aria-label="Orders to consolidate"
      [hasMore]="orders().length < total"
      [items]="orders()"
      [loading]="loading()"
      (loadMore)="handleLoadMore()"
    ></div>
  `,
})
export class TransferLoading {
  protected readonly total = TOTAL;
  protected readonly orders = signal<TransferItem[]>(
    Array.from({ length: PAGE_SIZE }, (_, index) => orderAt(index)),
  );
  protected readonly loading = signal(false);

  protected async handleLoadMore() {
    if (this.loading()) return;
    this.loading.set(true);
    const page = await fetchOrders(this.orders().length);
    this.orders.update((current) => [...current, ...page]);
    this.loading.set(false);
  }
}
