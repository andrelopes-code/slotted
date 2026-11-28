import { useRef, useState } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { NotificationCenter } from '@slotted/react/notification-center';
import type {
  NotificationCenterHandle,
  NotificationCenterReadChange,
  NotificationItem,
} from '@slotted/react/notification-center';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const initial: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T09:55:00Z',
    read: false,
    tone: 'success',
  },
  {
    key: 'inv-2891',
    title: 'Invoice INV-2891 is 14 days overdue',
    time: '2026-09-17T08:20:00Z',
    read: false,
    tone: 'warning',
  },
  {
    key: 'cnt-31',
    title: 'Cycle count differs on Chai',
    time: '2026-09-16T15:12:00Z',
    read: false,
    tone: 'danger',
  },
];

export default function NotificationCenterHandleExample() {
  const [items, setItems] = useState(initial);
  const [unread, setUnread] = useState(initial.length);
  const center = useRef<NotificationCenterHandle>(null);

  function handleReadChange({ keys, read }: NotificationCenterReadChange) {
    setItems((current) =>
      current.map((item) => (keys.includes(item.key) ? { ...item, read } : item)),
    );
  }

  return (
    <Stack gap={4}>
      <Inline gap={2}>
        <Button onClick={() => center.current?.focus()} size="sm" variant="outline">
          Focus the first article
        </Button>
        <Button onClick={() => center.current?.markAllRead()} size="sm" variant="outline">
          Mark all read
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        Unread reported by the center: {unread}
      </Text>

      <NotificationCenter
        items={items}
        now={now}
        onReadChange={handleReadChange}
        onUnreadChange={setUnread}
        ref={center}
        timeZone="UTC"
      />
    </Stack>
  );
}
