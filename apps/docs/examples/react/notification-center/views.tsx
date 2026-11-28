import { useState } from 'react';
import { Stack } from '@slotted/react/stack';
import { NotificationCenter } from '@slotted/react/notification-center';
import type { NotificationItem } from '@slotted/react/notification-center';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const items: NotificationItem[] = [
  {
    key: 'so-1842',
    title: 'SO-1842 partially fulfilled',
    description: '6 units of Servo Motor MX-240 are backordered.',
    time: '2026-09-17T08:20:00Z',
    read: false,
    tone: 'warning',
  },
  {
    key: 'inv-2891',
    title: 'Martha Stone paid $2,700.00 on INV-2891',
    time: '2026-09-17T07:05:00Z',
    read: true,
    tone: 'success',
  },
  {
    key: 'tck-10492',
    title: 'Daniel Okafor assigned you TCK-10492',
    time: '2026-09-17T06:40:00Z',
    read: false,
    tone: 'accent',
  },
];

const mentions: NotificationItem[] = [
  {
    key: 'cmt-1',
    title: 'Priya Raman mentioned you on TCK-10493',
    description: '“Can you confirm the carrier for this pallet?”',
    time: '2026-09-17T09:10:00Z',
    read: false,
    tone: 'secondary',
  },
];

const views = [
  { value: 'all', label: 'All' },
  { value: 'mentions', label: 'Mentions', count: mentions.length },
  { value: 'archived', label: 'Archived' },
];

export default function NotificationCenterViewsExample() {
  const [view, setView] = useState('all');

  return (
    <Stack gap={8}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Built-in views, opening on Unread
        </Text>
        <NotificationCenter defaultView="unread" items={items} now={now} timeZone="UTC" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Own views, controlled; Archived is refused
        </Text>
        <NotificationCenter
          items={view === 'mentions' ? mentions : items}
          now={now}
          onViewChange={(next, request) => {
            if (next === 'archived') {
              request.cancel();
            } else {
              setView(next);
            }
          }}
          timeZone="UTC"
          view={view}
          views={views}
        />
      </Stack>
    </Stack>
  );
}
