import { NotificationCenter } from '@slotted/react/notification-center';
import type { NotificationItem } from '@slotted/react/notification-center';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const items: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    description: 'Exotic Liquids confirmed delivery for October 14.',
    time: '2026-09-17T09:55:00Z',
    read: false,
    tone: 'success',
  },
  {
    key: 'inv-2891',
    title: 'Invoice INV-2891 is 14 days overdue',
    time: '2026-09-17T08:20:00Z',
    read: true,
    tone: 'warning',
  },
];

export default function NotificationCenterSizesExample() {
  return (
    <Stack gap={8}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          size=&quot;md&quot; level=&quot;2&quot;: a page
        </Text>
        <NotificationCenter items={items} now={now} timeZone="UTC" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          size=&quot;sm&quot; level=&quot;4&quot;: a popover under an h3
        </Text>
        <NotificationCenter items={items} level="4" now={now} size="sm" timeZone="UTC" />
      </Stack>
    </Stack>
  );
}
