import { Button } from '@slotted/react/button';
import { NotificationCenter } from '@slotted/react/notification-center';
import type {
  NotificationCenterControls,
  NotificationItem,
} from '@slotted/react/notification-center';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const items: NotificationItem[] = [
  {
    key: 'shp-9841',
    title: 'Shipment SHP-9841 left Seattle',
    time: '2026-09-17T07:05:00Z',
    read: false,
    tone: 'info',
    actions: (
      <Button size="sm" tone="secondary" variant="outline">
        View shipment
      </Button>
    ),
  },
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T09:55:00Z',
    read: true,
    tone: 'success',
    actions: (
      <Button size="sm" tone="secondary" variant="outline">
        View order
      </Button>
    ),
  },
];

const values: NotificationCenterControls[] = ['both', 'read', 'dismiss', 'none'];

export default function NotificationCenterControlsExample() {
  return (
    <Stack gap={8}>
      {values.map((controls) => (
        <Stack gap={2} key={controls}>
          <Text size="sm" tone="muted">
            controls=&quot;{controls}&quot;
          </Text>
          <NotificationCenter controls={controls} items={items} now={now} timeZone="UTC" />
        </Stack>
      ))}
    </Stack>
  );
}
