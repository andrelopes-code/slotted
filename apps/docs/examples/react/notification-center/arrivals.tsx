import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { NotificationCenter } from '@slotted/react/notification-center';
import type { NotificationItem } from '@slotted/react/notification-center';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const current: NotificationItem[] = [
  {
    key: 'so-1842',
    title: 'SO-1842 partially fulfilled',
    time: '2026-09-17T08:20:00Z',
    read: false,
    tone: 'warning',
  },
  {
    key: 'tck-10492',
    title: 'Daniel Okafor assigned you TCK-10492',
    time: '2026-09-17T06:40:00Z',
    read: false,
    tone: 'accent',
  },
];

const arriving: NotificationItem[] = [
  {
    key: 'so-1844',
    title: 'New order SO-1844 received',
    description: 'Meridian Controls Group, 3 lines, $18,900.00.',
    time: '2026-09-17T10:18:00Z',
    read: false,
    tone: 'info',
  },
  {
    key: 'tck-10493',
    title: 'Priya Raman commented on TCK-10493',
    time: '2026-09-17T10:19:00Z',
    read: false,
    tone: 'secondary',
  },
];

export default function NotificationCenterArrivalsExample() {
  const [items, setItems] = useState(current);
  const [scheduled, setScheduled] = useState(false);

  function handleDeliver() {
    setScheduled(true);
    setTimeout(() => setItems([...arriving, ...current]), 5000);
  }

  return (
    <Stack gap={4}>
      <Inline>
        <Button disabled={scheduled} onClick={handleDeliver} size="sm" variant="outline">
          Deliver two notifications in 5 seconds
        </Button>
      </Inline>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          arrivals=&quot;hold&quot;: focus an article before they arrive
        </Text>
        <NotificationCenter arrivals="hold" items={items} now={now} timeZone="UTC" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          arrivals=&quot;show&quot;: the new rows show at once, whatever has focus
        </Text>
        <NotificationCenter arrivals="show" items={items} now={now} timeZone="UTC" />
      </Stack>
    </Stack>
  );
}
