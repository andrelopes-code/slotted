import { Stack } from '@slotted/react/stack';
import { Timeline, TimelineItem } from '@slotted/react/timeline';
import { Text } from '@slotted/react/typography';

const stages = [
  { title: 'Order confirmed' },
  { title: 'Packed at the Reno warehouse' },
  { current: true, title: 'In transit' },
  { loading: true, title: 'Customs review' },
  { title: 'Delivered' },
];

const newestFirst = [...stages].reverse();

export default function TimelineStatuses() {
  return (
    <Stack gap={6}>
      <Stack gap={2}>
        <Text weight="semibold">oldest-first</Text>
        <Timeline autoComplete label="Parcel NW-5521" tone="accent">
          {stages.map((stage) => (
            <TimelineItem
              current={stage.current}
              key={stage.title}
              loading={stage.loading}
              title={stage.title}
            />
          ))}
        </Timeline>
      </Stack>

      <Stack gap={2}>
        <Text weight="semibold">newest-first</Text>
        <Timeline autoComplete label="Parcel NW-5521" order="newest-first" tone="accent">
          {newestFirst.map((stage) => (
            <TimelineItem
              current={stage.current}
              key={stage.title}
              loading={stage.loading}
              title={stage.title}
            />
          ))}
        </Timeline>
      </Stack>
    </Stack>
  );
}
