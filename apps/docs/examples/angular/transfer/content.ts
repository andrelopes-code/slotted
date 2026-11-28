import { Component } from '@angular/core';
import { SlListboxLabel, SlListboxMeta } from '@slotted/angular/listbox';
import { SlTransfer, SlTransferFooter, SlTransferItem } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';
import { SlText } from '@slotted/angular/typography';

interface Permission extends TransferItem {
  scope: string;
}

@Component({
  selector: 'app-transfer-content',
  imports: [SlListboxLabel, SlListboxMeta, SlText, SlTransfer, SlTransferFooter, SlTransferItem],
  template: `
    <div
      slTransfer
      aria-label="Permissions of the support role"
      [defaultTargetKeys]="granted"
      [items]="permissions"
    >
      <ng-template slTransferItem let-permission>
        <span slListboxLabel>{{ permission.label }}</span>
        <span slListboxMeta>{{ permission.scope }}</span>
      </ng-template>
      <ng-template slTransferFooter let-side>
        <span slText size="sm" tone="muted">
          {{ side === 'source' ? 'Not granted to the role' : 'Granted to the role' }}
        </span>
      </ng-template>
    </div>
  `,
})
export class TransferContent {
  protected readonly granted = ['orders.view', 'orders.refund', 'legacy.reports.export'];
  protected readonly permissions: Permission[] = [
    { key: 'orders.view', label: 'View orders', scope: 'Orders' },
    { key: 'orders.refund', label: 'Refund orders', scope: 'Orders' },
    { key: 'orders.cancel', label: 'Cancel shipped orders', scope: 'Orders', disabled: true },
    { key: 'stock.adjust', label: 'Adjust stock counts', scope: 'Inventory' },
    { key: 'invoices.export', label: 'Export invoices', scope: 'Finance' },
    { key: 'payouts.approve', label: 'Approve supplier payouts', scope: 'Finance' },
  ];
}
