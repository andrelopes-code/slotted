import { ScrollArea, ScrollAreaDefaultsProvider } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SHIPMENTS = [
  'SH-20418 · Rotterdam · In transit',
  'SH-20419 · Hamburg · Loading',
  'SH-20420 · Antwerp · Delivered',
  'SH-20421 · Lyon · In transit',
  'SH-20422 · Milan · Held at customs',
  'SH-20423 · Madrid · Loading',
];

export default function ScrollAreaDefaultsExample() {
  return (
    <ScrollAreaDefaultsProvider fade="end" scrollbars="hover">
      <Stack gap={3}>
        <Stack gap={1}>
          <Text size="sm" weight="semibold">
            From the provider
          </Text>
          <ScrollArea maxBlockSize="5rem" messages={{ label: 'Shipments, provider defaults' }}>
            <ScrollArea.Content>
              <Stack gap={1}>
                {SHIPMENTS.map((line) => (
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
            fade both, scrollbars auto
          </Text>
          <ScrollArea
            fade="both"
            maxBlockSize="5rem"
            messages={{ label: 'Shipments, own values' }}
            scrollbars="auto"
          >
            <ScrollArea.Content>
              <Stack gap={1}>
                {SHIPMENTS.map((line) => (
                  <Text key={line} size="sm">
                    {line}
                  </Text>
                ))}
              </Stack>
            </ScrollArea.Content>
          </ScrollArea>
        </Stack>
      </Stack>
    </ScrollAreaDefaultsProvider>
  );
}
