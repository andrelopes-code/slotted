import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';
import { Text } from '@slotted/react/typography';

const APPROVERS: TransferItem[] = [
  { key: 'anna', label: 'Anna Stone', description: 'Warehouse operations' },
  { key: 'bruce', label: 'Bruce Lane', description: 'Finance' },
  { key: 'carla', label: 'Carla Day', description: 'Customer support' },
  { key: 'daniel', label: 'Daniel Okafor', description: 'Procurement' },
  { key: 'elise', label: 'Elise Pratt', description: 'Merchandising' },
  { key: 'fabian', label: 'Fabian Nash', description: 'Logistics' },
];

export default function TransferForm() {
  const [posted, setPosted] = useState<string | null>(null);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const keys = new FormData(event.currentTarget).getAll('approvers');
    setPosted(keys.length > 0 ? keys.join(', ') : 'nothing');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <Transfer
          aria-label="Approvers of purchase orders"
          defaultTargetKeys={['bruce']}
          items={APPROVERS}
          name="approvers"
        />
        <Inline gap={3} align="center">
          <Button type="submit">Save</Button>
          {posted && (
            <Text size="sm" tone="muted">
              Posted {posted}
            </Text>
          )}
        </Inline>
      </Stack>
    </form>
  );
}
