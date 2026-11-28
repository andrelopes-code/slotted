import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { CommandPalette, CommandPaletteTrigger } from '@slotted/react/command-palette';
import type { CommandGroup, CommandPaletteItem } from '@slotted/react/command-palette';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

const groups: CommandGroup[] = [
  { id: 'go', label: 'Go to' },
  { id: 'actions', label: 'Actions' },
];

const items: CommandPaletteItem[] = [
  { id: 'orders', label: 'Orders', description: 'Open and fulfilled orders', group: 'go' },
  { id: 'inventory', label: 'Inventory', description: 'Stock levels by warehouse', group: 'go' },
  { id: 'shipments', label: 'Shipments', group: 'go' },
  {
    id: 'create-order',
    label: 'Create order',
    keywords: ['new', 'sale'],
    group: 'actions',
    shortcut: 'mod+shift+o',
  },
  { id: 'export-invoices', label: 'Export invoices', keywords: ['csv'], group: 'actions' },
  {
    id: 'reorder',
    label: 'Reorder low-stock products',
    group: 'actions',
    shortcut: 'mod+shift+r',
  },
];

export default function CommandPaletteBasicExample() {
  const [last, setLast] = useState('None yet');

  return (
    <Inline align="center" gap={3}>
      <CommandPalette groups={groups} items={items} onSelect={(item) => setLast(item.label)}>
        <CommandPaletteTrigger
          render={(props) => (
            <Button {...props} tone="secondary" variant="outline">
              Search commands
            </Button>
          )}
        />
      </CommandPalette>

      <Text size="sm" tone="muted">
        Last command: {last}
      </Text>
    </Inline>
  );
}
