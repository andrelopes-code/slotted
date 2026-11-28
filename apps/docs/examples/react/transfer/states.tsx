import { Stack } from '@slotted/react/stack';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';

const SUPPLIERS: TransferItem[] = [
  { key: 'acme', label: 'Acme Packaging', description: 'Net 30' },
  { key: 'harbor', label: 'Harbor Freight Lines', description: 'Net 45' },
  { key: 'summit', label: 'Summit Paper Co.', description: 'Net 30' },
  { key: 'pacific', label: 'Pacific Labels', description: 'Net 15' },
];

export default function TransferStates() {
  return (
    <Stack gap={6}>
      <Transfer
        aria-label="Approved suppliers, disabled"
        defaultTargetKeys={['acme']}
        disabled
        items={SUPPLIERS}
        rows={3}
      />
      <Transfer
        aria-label="Approved suppliers, read-only"
        defaultTargetKeys={['harbor']}
        items={SUPPLIERS}
        readOnly
        rows={3}
      />
      <Transfer
        aria-label="Approved suppliers, invalid"
        invalid
        items={SUPPLIERS}
        required
        rows={3}
      />
    </Stack>
  );
}
