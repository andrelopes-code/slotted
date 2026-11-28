import { useState } from 'react';
import { NotificationCenter } from '@slotted/react/notification-center';
import type {
  NotificationCenterGrowing,
  NotificationItem,
} from '@slotted/react/notification-center';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const firstPage: NotificationItem[] = [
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
];

const secondPage: NotificationItem[] = [
  {
    key: 'cnt-31',
    title: 'Cycle count differs on Chai',
    time: '2026-09-16T15:12:00Z',
    read: true,
    tone: 'danger',
  },
  {
    key: 'rep-37',
    title: 'Weekly sales report is ready',
    time: '2026-09-16T09:00:00Z',
    read: true,
    tone: 'accent',
  },
];

interface PagedProps {
  growing: Exclude<NotificationCenterGrowing, 'none'>;
}

function Paged({ growing }: PagedProps) {
  const [items, setItems] = useState(firstPage);
  const [loading, setLoading] = useState(false);
  const complete = items.length > firstPage.length;

  function handleLoadMore() {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setItems([...firstPage, ...secondPage]);
      setLoading(false);
    }, 1200);
  }

  return (
    <NotificationCenter
      count={firstPage.length + secondPage.length}
      growing={complete ? 'none' : growing}
      items={items}
      loading={loading}
      now={now}
      onLoadMore={handleLoadMore}
      timeZone="UTC"
    />
  );
}

export default function NotificationCenterGrowingExample() {
  return (
    <Stack gap={8}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          growing=&quot;button&quot;: Load more asks for the next page
        </Text>
        <Paged growing="button" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          growing=&quot;scroll&quot;: the end of the list in view asks for it
        </Text>
        <Paged growing="scroll" />
      </Stack>
    </Stack>
  );
}
