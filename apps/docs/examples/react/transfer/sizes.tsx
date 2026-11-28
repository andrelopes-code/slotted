import { Stack } from '@slotted/react/stack';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';

const STORES: TransferItem[] = [
  { key: 'seattle', label: 'Seattle flagship', description: 'Opened 2014' },
  { key: 'portland', label: 'Portland Pearl', description: 'Opened 2017' },
  { key: 'austin', label: 'Austin South Congress', description: 'Opened 2019' },
  { key: 'denver', label: 'Denver Larimer', description: 'Opened 2021' },
  { key: 'chicago', label: 'Chicago Fulton Market', description: 'Opened 2023' },
];

export default function TransferSizes() {
  return (
    <Stack gap={6}>
      <Transfer
        aria-label="Stores, size sm"
        defaultTargetKeys={['seattle']}
        items={STORES}
        rows={3}
        size="sm"
      />
      <Transfer
        aria-label="Stores, size md"
        defaultTargetKeys={['portland']}
        items={STORES}
        rows={3}
        size="md"
      />
      <Transfer
        aria-label="Stores, size lg"
        defaultTargetKeys={['austin']}
        items={STORES}
        rows={3}
        size="lg"
      />
    </Stack>
  );
}
