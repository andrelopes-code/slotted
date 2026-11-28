import { Component } from '@angular/core';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';

@Component({
  selector: 'app-transfer-messages',
  imports: [SlTransfer],
  template: `
    <div
      slTransfer
      aria-label="Roles of a warehouse user"
      [defaultTargetKeys]="['picker']"
      [items]="roles"
      [messages]="messages"
      [rows]="5"
    ></div>
  `,
})
export class TransferMessages {
  protected readonly messages = {
    source: 'Not granted',
    target: 'Granted',
    moveToTarget: 'Grant',
    moveAllToTarget: 'Grant all',
    moveToSource: 'Revoke',
    moveAllToSource: 'Revoke all',
    count: '{total, plural, one {# role} other {# roles}}',
    moved: '{count} roles set to {pane}',
    movedOne: '{item} set to {pane}',
  };
  protected readonly roles: TransferItem[] = [
    { key: 'picker', label: 'Picker', description: 'Scans and picks orders' },
    { key: 'packer', label: 'Packer', description: 'Packs and labels parcels' },
    { key: 'receiver', label: 'Receiver', description: 'Books inbound shipments' },
    { key: 'counter', label: 'Cycle counter', description: 'Counts bins against the system' },
    { key: 'lead', label: 'Shift lead', description: 'Assigns work and approves overrides' },
  ];
}
