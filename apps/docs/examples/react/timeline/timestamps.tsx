import { Stack } from '@slotted/react/stack';
import { Timeline, TimelineItem } from '@slotted/react/timeline';
import { Text } from '@slotted/react/typography';

const zones = ['America/Sao_Paulo', 'America/New_York'];
const now = Date.UTC(2026, 8, 14, 15, 0);

export default function TimelineTimestamps() {
  return (
    <Stack gap={6}>
      {zones.map((zone) => (
        <Stack gap={2} key={zone}>
          <Text weight="semibold">{zone}</Text>
          <Timeline label="Invoice INV-4821" locale="en-US" timeZone={zone}>
            <TimelineItem time="2026-09-14T09:30:00" title="Approved (wall-clock value)" />
            <TimelineItem time="2026-09-14T14:00:00Z" title="Paid (instant)" />
          </Timeline>
        </Stack>
      ))}

      <Stack gap={2}>
        <Text weight="semibold">relative</Text>
        <Timeline label="Invoice INV-4821" locale="en-US" now={now} timeFormat="relative">
          <TimelineItem time="2026-09-13T15:00:00Z" title="Reminder sent" />
          <TimelineItem time="2026-09-14T12:30:00Z" title="Payment received" />
          <TimelineItem
            time="2026-09-30T18:00:00Z"
            timeLabel="Sep 30, close of business"
            title="Month-end close"
          />
        </Timeline>
      </Stack>
    </Stack>
  );
}
