import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { CommandPalette, CommandPaletteTrigger } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function CommandPaletteAsyncExample() {
  const [status, setStatus] = useState('Inventory not synced');
  const items: CommandPaletteItem[] = [
    {
      id: 'sync',
      label: 'Sync inventory',
      description: 'Takes two seconds',
      onSelect: () => wait(2000).then(() => setStatus('Inventory synced')),
    },
    {
      id: 'publish',
      label: 'Publish price list',
      description: 'Rejected: no effective date',
      onSelect: () => Promise.reject(new Error('The price list has no effective date')),
    },
    { id: 'audit', label: 'Open audit log' },
  ];

  return (
    <Inline align="center" gap={3}>
      <CommandPalette hotkey={null} items={items}>
        <CommandPaletteTrigger
          render={(props) => (
            <Button {...props} tone="secondary" variant="outline">
              Run command
            </Button>
          )}
        />
      </CommandPalette>

      <Text size="sm" tone="muted">
        {status}
      </Text>
    </Inline>
  );
}
