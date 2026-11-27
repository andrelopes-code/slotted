import { useId } from 'react';

import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const CUTOFFS = [
  'Northwind Freight · 17:00',
  'Harbor Parcel · 17:30',
  'Alpine Express · 16:45',
  'Meridian Cargo · 18:00',
  'Baltic Lines · 15:30',
  'Coastal Courier · 17:15',
];

export default function ScrollAreaName() {
  const headingId = useId();

  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          messages.label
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
        <Heading id={headingId} level={2} size="sm">
          Pickup windows
        </Heading>
        <ScrollArea labelledBy={headingId} maxBlockSize="5rem">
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
          Content that fits
        </Text>
        <ScrollArea maxBlockSize="5rem" messages={{ label: 'Dock slots' }}>
          <ScrollArea.Content>
            <Text size="sm">Dock 2 · 08:00</Text>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>
    </Stack>
  );
}
