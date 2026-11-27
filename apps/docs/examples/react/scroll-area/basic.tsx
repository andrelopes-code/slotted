import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const NOTICES = [
  {
    title: 'Dock 4 closed on Thursday',
    body: 'Resurfacing runs from 06:00 to 14:00. Inbound trucks move to docks 2 and 3.',
  },
  {
    title: 'Cycle count in aisle 12',
    body: 'Counting starts at 22:00 on Friday. Pick faces in aisle 12 stay frozen until 04:00.',
  },
  {
    title: 'Carrier cutoff moved',
    body: 'Parcel pickups now close at 17:30 instead of 18:00 for every regional carrier.',
  },
  {
    title: 'Cold room 2 alarm test',
    body: 'The temperature alarm is tested on Monday at 09:00. No action is needed on the floor.',
  },
  {
    title: 'New reorder points',
    body: 'Reorder points for 340 products were recalculated from the last 90 days of demand.',
  },
  {
    title: 'Returns restocked daily',
    body: 'Returns received before 15:00 are back on the shelf the same day.',
  },
];

export default function ScrollAreaBasic() {
  return (
    <ScrollArea maxBlockSize="14rem" messages={{ label: 'Warehouse notices' }}>
      <ScrollArea.Content>
        <Stack gap={4}>
          {NOTICES.map((notice) => (
            <Stack gap={1} key={notice.title}>
              <Text size="sm" weight="semibold">
                {notice.title}
              </Text>
              <Text size="sm" tone="muted">
                {notice.body}
              </Text>
            </Stack>
          ))}
        </Stack>
      </ScrollArea.Content>
    </ScrollArea>
  );
}
