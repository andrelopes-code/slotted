import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const PICKS = [
  'Aisle 01 · 14 lines',
  'Aisle 02 · 9 lines',
  'Aisle 03 · 22 lines',
  'Aisle 04 · 6 lines',
  'Aisle 05 · 17 lines',
  'Aisle 06 · 11 lines',
  'Aisle 07 · 3 lines',
  'Aisle 08 · 19 lines',
];

const OVERSCROLLS = ['contain', 'auto', 'none'] as const;

export default function ScrollAreaOverscrollExample() {
  return (
    <Stack gap={3}>
      {OVERSCROLLS.map((overscroll) => (
        <Stack gap={1} key={overscroll}>
          <Text size="sm" weight="semibold">
            {overscroll}
          </Text>
          <ScrollArea
            maxBlockSize="4.5rem"
            messages={{ label: `Pick lists, overscroll ${overscroll}` }}
            overscroll={overscroll}
          >
            <ScrollArea.Content>
              <Stack gap={1}>
                {PICKS.map((pick) => (
                  <Text key={pick} size="sm">
                    {pick}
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
