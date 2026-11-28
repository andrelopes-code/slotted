import { useState } from 'react';
import { Stack } from '@slotted/react/stack';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem, TransferSide } from '@slotted/react/transfer';
import { Text } from '@slotted/react/typography';

const WAREHOUSES: TransferItem[] = [
  { key: 'seattle', label: 'Seattle', description: 'Pacific Northwest' },
  { key: 'reno', label: 'Reno', description: 'Mountain West' },
  { key: 'dallas', label: 'Dallas', description: 'South Central' },
  { key: 'columbus', label: 'Columbus', description: 'Midwest' },
  { key: 'atlanta', label: 'Atlanta', description: 'Southeast' },
  { key: 'newark', label: 'Newark', description: 'Northeast' },
];

export default function TransferLayout() {
  const [pane, setPane] = useState<TransferSide>('source');

  return (
    <Stack gap={6}>
      <Transfer
        aria-label="Warehouses in two columns"
        defaultTargetKeys={['seattle']}
        items={WAREHOUSES}
        layout="columns"
        rows={4}
      />
      <Transfer
        aria-label="Warehouses in two steps"
        defaultTargetKeys={['seattle']}
        items={WAREHOUSES}
        layout="steps"
        onPaneChange={setPane}
        pane={pane}
        rows={4}
      />
      <Text size="sm" tone="muted">
        Step shown: {pane === 'source' ? 'Available' : 'Chosen'}.
      </Text>
    </Stack>
  );
}
