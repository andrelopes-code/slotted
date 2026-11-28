import { useState } from 'react';
import { Stack } from '@slotted/react/stack';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';
import { Text } from '@slotted/react/typography';

const PEOPLE: TransferItem[] = [
  { key: 'anna', label: 'Anna Stone', description: 'Warehouse operations' },
  { key: 'bruce', label: 'Bruce Lane', description: 'Finance' },
  { key: 'carla', label: 'Carla Day', description: 'Customer support' },
  { key: 'daniel', label: 'Daniel Okafor', description: 'Procurement' },
  { key: 'elise', label: 'Elise Pratt', description: 'Merchandising' },
  { key: 'fabian', label: 'Fabian Nash', description: 'Logistics' },
  { key: 'grace', label: 'Grace Park', description: 'Finance' },
  { key: 'hugh', label: 'Hugh Mason', description: 'Warehouse operations' },
];

export default function TransferControlled() {
  const [recipients, setRecipients] = useState<readonly string[]>(['anna', 'bruce']);
  const [selected, setSelected] = useState<readonly string[]>([]);

  const names = PEOPLE.filter((person) => recipients.includes(person.key)).map(
    (person) => person.label,
  );

  return (
    <Stack gap={4}>
      <Transfer
        aria-label="Recipients of the stock report"
        items={PEOPLE}
        onSelectedKeysChange={setSelected}
        onTargetKeysChange={setRecipients}
        selectedKeys={selected}
        targetKeys={recipients}
      />
      <Text size="sm" tone="muted">
        Recipients: {names.length > 0 ? names.join(', ') : 'nobody'}. {selected.length} selected.
      </Text>
    </Stack>
  );
}
