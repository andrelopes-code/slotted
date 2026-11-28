import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const none: CommandPaletteItem[] = [];

const carriers: CommandPaletteItem[] = [
  { id: 'speedy', label: 'Speedy Express', description: 'Seattle to Portland' },
  { id: 'united', label: 'United Package', description: 'Domestic ground' },
  { id: 'federal', label: 'Federal Shipping', description: 'Overnight air' },
];

export default function CommandPaletteLoadingExample() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Nothing to show yet
        </Text>
        <CommandPalette
          defaultQuery="carrier"
          footer={null}
          items={none}
          loading
          presentation="inline"
        />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Refreshing the rows on screen
        </Text>
        <CommandPalette footer={null} items={carriers} loading presentation="inline" />
      </Stack>
    </Stack>
  );
}
