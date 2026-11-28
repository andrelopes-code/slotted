import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const items: CommandPaletteItem[] = [
  { id: 'deposit-report', label: 'Direct deposit report' },
  { id: 'received', label: 'Mark as received' },
  { id: 'archive', label: 'Archive order' },
  { id: 'restock', label: 'Restock warehouse', keywords: ['receiving'] },
  { id: 'reconcile', label: 'Reconcile invoices' },
  { id: 'packing-slip', label: 'Print packing slip' },
  { id: 'receive', label: 'Receive shipment' },
];

export default function CommandPaletteRankingExample() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Default ranker
        </Text>
        <CommandPalette defaultQuery="rec" footer={null} items={items} presentation="inline" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          rank is null: the list as it came
        </Text>
        <CommandPalette
          defaultQuery="rec"
          footer={null}
          items={items}
          presentation="inline"
          rank={null}
        />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          highlightMatch is false
        </Text>
        <CommandPalette
          defaultQuery="rec"
          footer={null}
          highlightMatch={false}
          items={items}
          presentation="inline"
        />
      </Stack>
    </Stack>
  );
}
