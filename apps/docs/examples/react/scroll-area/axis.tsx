import { Inline } from '@slotted/react/inline';
import { ScrollArea } from '@slotted/react/scroll-area';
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

const HUBS = [
  'Rotterdam hub',
  'Hamburg hub',
  'Antwerp hub',
  'Lyon hub',
  'Milan hub',
  'Madrid hub',
  'Lisbon hub',
  'Porto hub',
];

const EVENTS = [
  'SH-20418 · 14:02 · https://tracking.northwind.example/shipments/SH-20418/events/departed',
  'SH-20419 · 14:03 · https://tracking.northwind.example/shipments/SH-20419/events/loaded',
  'SH-20420 · 14:05 · https://tracking.northwind.example/shipments/SH-20420/events/delivered',
  'SH-20421 · 14:06 · https://tracking.northwind.example/shipments/SH-20421/events/departed',
  'SH-20422 · 14:08 · https://tracking.northwind.example/shipments/SH-20422/events/held',
  'SH-20423 · 14:09 · https://tracking.northwind.example/shipments/SH-20423/events/loaded',
];

export default function ScrollAreaAxisExample() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          block
        </Text>
        <ScrollArea axis="block" maxBlockSize="6rem" messages={{ label: 'Shipments' }}>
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
          inline
        </Text>
        <ScrollArea axis="inline" messages={{ label: 'Hubs' }}>
          <ScrollArea.Content>
            <Inline gap={5} wrap="nowrap">
              {HUBS.map((hub) => (
                <Text key={hub} size="sm" wrap="nowrap">
                  {hub}
                </Text>
              ))}
            </Inline>
          </ScrollArea.Content>
        </ScrollArea>
      </Stack>

      <Stack gap={1}>
        <Text size="sm" weight="semibold">
          both
        </Text>
        <ScrollArea axis="both" maxBlockSize="6rem" messages={{ label: 'Tracking events' }}>
          <ScrollArea.Content>
            <Stack gap={1}>
              {EVENTS.map((line) => (
                <Text key={line} size="sm" wrap="nowrap">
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
