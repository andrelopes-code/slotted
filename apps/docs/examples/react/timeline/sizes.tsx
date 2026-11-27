import { Stack } from '@slotted/react/stack';
import { Timeline, TimelineItem } from '@slotted/react/timeline';
import { Text } from '@slotted/react/typography';

const sizes = ['sm', 'md', 'lg'] as const;

export default function TimelineSizes() {
  return (
    <Stack gap={6}>
      {sizes.map((size) => (
        <Stack gap={2} key={size}>
          <Text weight="semibold">{size}</Text>
          <Timeline label="Cycle count CC-0912" size={size}>
            <TimelineItem
              description="Aisle 14, 212 locations."
              time="2026-09-12T07:30:00"
              title="Count started"
            />
            <TimelineItem
              description="9 locations differ from the system."
              time="2026-09-12T11:05:00"
              title="Count submitted"
            />
          </Timeline>
        </Stack>
      ))}
    </Stack>
  );
}
