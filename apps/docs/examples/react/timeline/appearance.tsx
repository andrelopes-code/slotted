import { Stack } from '@slotted/react/stack';
import { Timeline, TimelineItem } from '@slotted/react/timeline';
import { Text } from '@slotted/react/typography';

const rows = [
  {
    events: [
      { title: 'Quote approved', tone: 'accent' },
      { title: 'Payment received', tone: 'success' },
    ],
    variant: 'solid',
  },
  {
    events: [
      { title: 'Shipment delayed', tone: 'warning' },
      { title: 'Carrier notified', tone: 'info' },
    ],
    variant: 'outline',
  },
  {
    events: [
      { title: 'Payment failed', tone: 'danger' },
      { title: 'Reminder sent', tone: 'secondary' },
    ],
    variant: 'subtle',
  },
  {
    events: [
      { title: 'Stock counted', tone: 'success' },
      { title: 'Variance found', tone: 'danger' },
    ],
    variant: 'plain',
  },
] as const;

export default function TimelineAppearance() {
  return (
    <Stack gap={6}>
      {rows.map((row) => (
        <Stack gap={2} key={row.variant}>
          <Text weight="semibold">{row.variant}</Text>
          <Timeline label="Order SO-7714" variant={row.variant}>
            {row.events.map((event) => (
              <TimelineItem key={event.title} title={event.title} tone={event.tone} />
            ))}
          </Timeline>
        </Stack>
      ))}
    </Stack>
  );
}
