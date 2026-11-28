import {
  NotificationCenter,
  NotificationCenterDefaultsProvider,
} from '@slotted/react/notification-center';
import type { NotificationItem } from '@slotted/react/notification-center';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const items: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T09:55:00Z',
    read: false,
    tone: 'success',
  },
  {
    key: 'cnt-31',
    title: 'Cycle count differs on Chai',
    time: '2026-09-16T15:12:00Z',
    read: false,
    tone: 'danger',
  },
];

export default function NotificationCenterTimeExample() {
  return (
    <NotificationCenterDefaultsProvider timeFormat="absolute" timeZone="America/Chicago">
      <Stack gap={8}>
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            From the provider: absolute, in Chicago
          </Text>
          <NotificationCenter items={items} now={now} />
        </Stack>

        <Stack gap={2}>
          <Text size="sm" tone="muted">
            Stated on the center: relative
          </Text>
          <NotificationCenter items={items} now={now} timeFormat="relative" />
        </Stack>
      </Stack>
    </NotificationCenterDefaultsProvider>
  );
}
