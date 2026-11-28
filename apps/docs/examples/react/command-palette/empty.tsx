import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const items: CommandPaletteItem[] = [
  { id: 'orders', label: 'Orders' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'shipments', label: 'Shipments' },
];

export default function CommandPaletteEmptyExample() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          The empty message
        </Text>
        <CommandPalette
          defaultQuery="pallet jack"
          footer={null}
          items={items}
          presentation="inline"
        />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          The empty prop
        </Text>
        <CommandPalette
          defaultQuery="pallet jack"
          empty={<span>No command matches. Try a section name.</span>}
          footer={null}
          items={items}
          presentation="inline"
        />
      </Stack>
    </Stack>
  );
}
