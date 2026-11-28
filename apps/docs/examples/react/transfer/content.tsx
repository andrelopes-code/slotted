import { ListboxLabel, ListboxMeta } from '@slotted/react/listbox';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';
import { Text } from '@slotted/react/typography';

interface Permission extends TransferItem {
  scope: string;
}

const PERMISSIONS: Permission[] = [
  { key: 'orders.view', label: 'View orders', scope: 'Orders' },
  { key: 'orders.refund', label: 'Refund orders', scope: 'Orders' },
  { key: 'orders.cancel', label: 'Cancel shipped orders', scope: 'Orders', disabled: true },
  { key: 'stock.adjust', label: 'Adjust stock counts', scope: 'Inventory' },
  { key: 'invoices.export', label: 'Export invoices', scope: 'Finance' },
  { key: 'payouts.approve', label: 'Approve supplier payouts', scope: 'Finance' },
];

export default function TransferContent() {
  return (
    <Transfer
      aria-label="Permissions of the support role"
      defaultTargetKeys={['orders.view', 'orders.refund', 'legacy.reports.export']}
      items={PERMISSIONS}
      renderFooter={(side) => (
        <Text size="sm" tone="muted">
          {side === 'source' ? 'Not granted to the role' : 'Granted to the role'}
        </Text>
      )}
      renderItem={(permission) => (
        <>
          <ListboxLabel>{permission.label}</ListboxLabel>
          <ListboxMeta>{permission.scope}</ListboxMeta>
        </>
      )}
    />
  );
}
