import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';

@Component({
  selector: 'app-transfer-states',
  imports: [SlStack, SlTransfer],
  template: `
    <div slStack [gap]="6">
      <div
        slTransfer
        aria-label="Approved suppliers, disabled"
        disabled
        [defaultTargetKeys]="['acme']"
        [items]="suppliers"
        [rows]="3"
      ></div>
      <div
        slTransfer
        aria-label="Approved suppliers, read-only"
        readOnly
        [defaultTargetKeys]="['harbor']"
        [items]="suppliers"
        [rows]="3"
      ></div>
      <div
        slTransfer
        aria-label="Approved suppliers, invalid"
        invalid
        required
        [items]="suppliers"
        [rows]="3"
      ></div>
    </div>
  `,
})
export class TransferStates {
  protected readonly suppliers: TransferItem[] = [
    { key: 'acme', label: 'Acme Packaging', description: 'Net 30' },
    { key: 'harbor', label: 'Harbor Freight Lines', description: 'Net 45' },
    { key: 'summit', label: 'Summit Paper Co.', description: 'Net 30' },
    { key: 'pacific', label: 'Pacific Labels', description: 'Net 15' },
  ];
}
