import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const PATHS = [
  '/exports/2026/09/inventory-snapshot-rotterdam-hub-all-locations-with-lot-numbers.csv',
  '/exports/2026/09/inventory-snapshot-hamburg-hub-all-locations-with-lot-numbers.csv',
  '/exports/2026/09/inventory-snapshot-antwerp-hub-all-locations-with-lot-numbers.csv',
];

const POLICY =
  'A return is accepted within 30 days of delivery when the product is unused and in its original packaging. The refund is issued to the original payment method within five business days after the warehouse inspects the parcel. Returns of refrigerated products are accepted only when the cold chain log shows no break.';

const SLOTS = ['Dock 2 · 08:00', 'Dock 3 · 09:30', 'Dock 5 · 11:00'];

export default function ScrollAreaVariety() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          Unbroken paths
        </Text>
        <ScrollArea axis="both" maxBlockSize="6rem" messages={{ label: 'Export files' }}>
          <ScrollArea.Content>
            <Stack gap={1}>
              {PATHS.map((path) => (
                <Text key={path} size="sm" wrap="nowrap">
                  {path}
                </Text>
              ))}
            </Stack>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>

      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          A long paragraph
        </Text>
        <ScrollArea maxBlockSize="4.5rem" messages={{ label: 'Return policy' }}>
          <ScrollArea.Content>
            <Text size="sm">{POLICY}</Text>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>

      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          Three short lines
        </Text>
        <ScrollArea maxBlockSize="6rem" messages={{ label: 'Dock slots' }}>
          <ScrollArea.Content>
            <Stack gap={1}>
              {SLOTS.map((slot) => (
                <Text key={slot} size="sm">
                  {slot}
                </Text>
              ))}
            </Stack>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>
    </Stack>
  );
}
