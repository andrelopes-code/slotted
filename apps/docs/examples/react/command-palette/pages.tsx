import { useState } from 'react';

import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const items: CommandPaletteItem[] = [
  {
    id: 'switch-warehouse',
    label: 'Switch warehouse…',
    keywords: ['location', 'site'],
    children: [
      { id: 'seattle', label: 'Seattle', description: 'Main distribution center' },
      { id: 'rotterdam', label: 'Rotterdam', description: 'European hub' },
      { id: 'singapore', label: 'Singapore', description: 'Asia-Pacific hub' },
    ],
  },
  {
    id: 'change-status',
    label: 'Change order status…',
    children: [
      { id: 'processing', label: 'Processing' },
      { id: 'shipped', label: 'Shipped' },
      { id: 'delivered', label: 'Delivered' },
    ],
  },
  { id: 'dashboard', label: 'Open dashboard' },
];

export default function CommandPalettePagesExample() {
  const [chosen, setChosen] = useState('None yet');

  return (
    <Stack gap={3}>
      <CommandPalette
        defaultPages={['switch-warehouse']}
        footer={null}
        items={items}
        onSelect={(item) => setChosen(item.label)}
        presentation="inline"
      />

      <Text size="sm" tone="muted">
        Last choice: {chosen}
      </Text>
    </Stack>
  );
}
