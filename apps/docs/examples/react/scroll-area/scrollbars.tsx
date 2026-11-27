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

const AREAS = [
  { scrollbars: 'auto', lines: SHIPMENTS },
  { scrollbars: 'always', lines: SHIPMENTS.slice(0, 2) },
  { scrollbars: 'hover', lines: SHIPMENTS },
  { scrollbars: 'none', lines: SHIPMENTS },
] as const;

export default function ScrollAreaScrollbarsExample() {
  return (
    <Stack gap={3}>
      {AREAS.map((area) => (
        <Stack gap={1} key={area.scrollbars}>
          <Text size="sm" weight="semibold">
            {area.scrollbars}
          </Text>
          <ScrollArea
            maxBlockSize="4.5rem"
            messages={{ label: `Shipments, scrollbars ${area.scrollbars}` }}
            scrollbars={area.scrollbars}
          >
            <ScrollArea.Content>
              <Stack gap={1}>
                {area.lines.map((line) => (
                  <Text key={line} size="sm">
                    {line}
                  </Text>
                ))}
              </Stack>
            </ScrollArea.Content>
          </ScrollArea>
        </Stack>
      ))}
    </Stack>
  );
}
