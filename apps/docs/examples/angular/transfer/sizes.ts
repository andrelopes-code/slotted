import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';

@Component({
  selector: 'app-transfer-sizes',
  imports: [SlStack, SlTransfer],
  template: `
    <div slStack [gap]="6">
      <div
        slTransfer
        aria-label="Stores, size sm"
        size="sm"
        [defaultTargetKeys]="['seattle']"
        [items]="stores"
        [rows]="3"
      ></div>
      <div
        slTransfer
        aria-label="Stores, size md"
        size="md"
        [defaultTargetKeys]="['portland']"
        [items]="stores"
        [rows]="3"
      ></div>
      <div
        slTransfer
        aria-label="Stores, size lg"
        size="lg"
        [defaultTargetKeys]="['austin']"
        [items]="stores"
        [rows]="3"
      ></div>
    </div>
  `,
})
export class TransferSizes {
  protected readonly stores: TransferItem[] = [
    { key: 'seattle', label: 'Seattle flagship', description: 'Opened 2014' },
    { key: 'portland', label: 'Portland Pearl', description: 'Opened 2017' },
    { key: 'austin', label: 'Austin South Congress', description: 'Opened 2019' },
    { key: 'denver', label: 'Denver Larimer', description: 'Opened 2021' },
    { key: 'chicago', label: 'Chicago Fulton Market', description: 'Opened 2023' },
  ];
}
