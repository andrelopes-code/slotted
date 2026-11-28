import { useState } from 'react';
import { Stack } from '@slotted/react/stack';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';
import { Text } from '@slotted/react/typography';

const WIDGETS: TransferItem[] = [
  { key: 'revenue', label: 'Revenue', description: 'Month to date, against target' },
  { key: 'orders', label: 'Orders', description: 'Placed today, by channel' },
  { key: 'stock', label: 'Low stock', description: 'Products below the reorder point' },
  { key: 'returns', label: 'Returns', description: 'Open return requests by age' },
  { key: 'fulfillment', label: 'Fulfillment time', description: 'Paid to shipped, median' },
  { key: 'shipping', label: 'Shipping cost', description: 'Per order, by carrier' },
  { key: 'reviews', label: 'Customer reviews', description: 'Average rating, last 30 days' },
];

export default function TransferReorder() {
  const [shown, setShown] = useState<readonly string[]>(['revenue', 'orders', 'stock']);

  const labels = shown.map((key) => WIDGETS.find((widget) => widget.key === key)?.label ?? key);

  return (
    <Stack gap={4}>
      <Transfer
        aria-label="Dashboard widgets"
        items={WIDGETS}
        messages={{ target: 'On the dashboard' }}
        onTargetKeysChange={setShown}
        reorderable
        searchable={false}
        selectAll={false}
        targetKeys={shown}
      />
      <Text size="sm" tone="muted">
        Drawn in this order: {labels.join(', ')}.
      </Text>
    </Stack>
  );
}
