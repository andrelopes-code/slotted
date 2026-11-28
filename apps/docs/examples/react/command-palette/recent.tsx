import { useState } from 'react';

import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const items: CommandPaletteItem[] = [
  { id: 'create-order', label: 'Create order' },
  { id: 'export-invoices', label: 'Export invoices' },
  { id: 'reorder', label: 'Reorder low-stock products' },
  { id: 'print-labels', label: 'Print shipping labels' },
  { id: 'close-day', label: 'Close the day' },
];

export default function CommandPaletteRecentExample() {
  const [recent, setRecent] = useState<readonly string[]>(['export-invoices', 'create-order']);

  return (
    <Stack gap={3}>
      <CommandPalette
        footer={null}
        items={items}
        onRecentChange={setRecent}
        presentation="inline"
        recent={recent}
        recentLimit={3}
      />

      <Text size="sm" tone="muted">
        Kept by the product: {recent.join(', ')}
      </Text>
    </Stack>
  );
}
