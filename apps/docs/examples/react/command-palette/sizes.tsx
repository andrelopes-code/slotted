import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const sizes = ['sm', 'md', 'lg'] as const;

const items: CommandPaletteItem[] = [
  { id: 'orders', label: 'Orders', description: 'Open and fulfilled orders' },
  { id: 'inventory', label: 'Inventory', description: 'Stock levels by warehouse' },
  { id: 'shipments', label: 'Shipments', meta: 'Page' },
];

export default function CommandPaletteSizesExample() {
  return (
    <Stack gap={5}>
      {sizes.map((size) => (
        <Stack gap={2} key={size}>
          <Text size="sm" tone="muted">
            size {size}
          </Text>
          <CommandPalette footer={null} items={items} presentation="inline" size={size} />
        </Stack>
      ))}
    </Stack>
  );
}
