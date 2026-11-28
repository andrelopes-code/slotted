import { useState } from 'react';

import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandGroup, CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const groups: CommandGroup[] = [
  { id: 'pages', label: 'Pages' },
  { id: 'actions', label: 'Actions' },
];

export default function CommandPaletteRowsExample() {
  const [last, setLast] = useState('None yet');
  const items: CommandPaletteItem[] = [
    { id: 'billing', label: 'Billing', href: '#billing', meta: 'Page', group: 'pages' },
    { id: 'carriers', label: 'Carriers', href: '#carriers', meta: 'Page', group: 'pages' },
    {
      id: 'invoice',
      label: 'Download last invoice',
      description: 'PDF, one page',
      group: 'actions',
      shortcut: 'mod+shift+i',
      onSelect: () => setLast('Invoice downloaded'),
    },
    {
      id: 'close-year',
      label: 'Close the fiscal year',
      description: 'Requires the finance role',
      disabled: true,
      group: 'actions',
    },
  ];

  return (
    <Stack gap={3}>
      <CommandPalette footer={null} groups={groups} items={items} presentation="inline" />

      <Text size="sm" tone="muted">
        Last action: {last}
      </Text>
    </Stack>
  );
}
