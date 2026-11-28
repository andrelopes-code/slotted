import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';

const ROLES: TransferItem[] = [
  { key: 'picker', label: 'Picker', description: 'Scans and picks orders' },
  { key: 'packer', label: 'Packer', description: 'Packs and labels parcels' },
  { key: 'receiver', label: 'Receiver', description: 'Books inbound shipments' },
  { key: 'counter', label: 'Cycle counter', description: 'Counts bins against the system' },
  { key: 'lead', label: 'Shift lead', description: 'Assigns work and approves overrides' },
];

const MESSAGES = {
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

export default function TransferMessages() {
  return (
    <Transfer
      aria-label="Roles of a warehouse user"
      defaultTargetKeys={['picker']}
      items={ROLES}
      messages={MESSAGES}
      rows={5}
    />
  );
}
