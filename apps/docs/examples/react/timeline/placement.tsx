import { Stack } from '@slotted/react/stack';
import { Timeline, TimelineItem, TimelineTime } from '@slotted/react/timeline';
import { Text } from '@slotted/react/typography';

const placements = ['end', 'start', 'alternate'] as const;

const stops = [
  { time: '2026-09-14T08:10:00', title: 'Picked at aisle 14' },
  { time: '2026-09-14T09:40:00', title: 'Packed on dock 3' },
  { time: '2026-09-14T11:15:00', title: 'Loaded on the Reno route' },
];

export default function TimelinePlacement() {
  return (
    <Stack gap={6}>
      {placements.map((placement) => (
        <Stack gap={2} key={placement}>
          <Text weight="semibold">{placement}</Text>
          <Timeline label="Transfer TR-2207" placement={placement}>
            {stops.map((stop) => (
              <TimelineItem
                key={stop.time}
                opposite={<TimelineTime value={stop.time} />}
                title={stop.title}
              />
            ))}
          </Timeline>
        </Stack>
      ))}
    </Stack>
  );
}
