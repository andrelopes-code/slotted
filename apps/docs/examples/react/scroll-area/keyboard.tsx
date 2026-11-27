import { Link } from '@slotted/react/link';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CUTOFFS = [
  'Northwind Freight · 17:00',
  'Harbor Parcel · 17:30',
  'Alpine Express · 16:45',
  'Meridian Cargo · 18:00',
  'Baltic Lines · 15:30',
  'Coastal Courier · 17:15',
];

export default function ScrollAreaKeyboardExample() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          tabbable
        </Text>
        <ScrollArea maxBlockSize="5rem" messages={{ label: 'Carrier cutoffs' }}>
          <ScrollArea.Content>
            <Stack gap={1}>
              {CUTOFFS.map((line) => (
                <Text key={line} size="sm">
                  {line}
                </Text>
              ))}
            </Stack>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>

      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          tabbable false
        </Text>
        <ScrollArea maxBlockSize="5rem" tabbable={false}>
          <ScrollArea.Content>
            <Stack gap={1}>
              <Link href="#carrier-portal">Open the carrier portal</Link>
              {CUTOFFS.map((line) => (
                <Text key={line} size="sm">
                  {line}
                </Text>
              ))}
            </Stack>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>
    </Stack>
  );
}
