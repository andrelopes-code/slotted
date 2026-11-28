import { useState } from 'react';
import { Link } from '@slotted/react/link';
import { NotificationCenter } from '@slotted/react/notification-center';
import type {
  NotificationCenterReadChange,
  NotificationItem,
} from '@slotted/react/notification-center';

const now = Date.parse('2026-09-17T10:20:00Z');

const initial: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    description: 'Exotic Liquids confirmed delivery for October 14.',
    time: '2026-09-17T09:55:00Z',
    read: false,
    href: '#po-4471',
    tone: 'success',
  },
  {
    key: 'inv-2891',
    title: 'Invoice INV-2891 is 14 days overdue',
    description: 'Grandma Kelly’s Homestead owes $4,120.00.',
    time: '2026-09-17T08:20:00Z',
    read: false,
    href: '#inv-2891',
    tone: 'warning',
  },
  {
    key: 'shp-9841',
    title: 'Shipment SHP-9841 left Seattle',
    description: '3 of 4 packages are on the carrier’s truck.',
    time: '2026-09-17T07:05:00Z',
    read: true,
    href: '#shp-9841',
    tone: 'info',
  },
  {
    key: 'cnt-31',
    title: 'Cycle count differs on Chai',
    description: 'Counted 39 units, the system shows 42.',
    time: '2026-09-16T15:12:00Z',
    read: false,
    href: '#cnt-31',
    tone: 'danger',
  },
];

export default function NotificationCenterBasicExample() {
  const [items, setItems] = useState(initial);

  function handleReadChange({ keys, read }: NotificationCenterReadChange) {
    setItems((current) =>
      current.map((item) => (keys.includes(item.key) ? { ...item, read } : item)),
    );
  }

  function handleRemove(key: string) {
    setItems((current) => current.filter((item) => item.key !== key));
  }

  return (
    <NotificationCenter
      actions={<Link href="#preferences">Preferences</Link>}
      items={items}
      now={now}
      onReadChange={handleReadChange}
      onRemove={handleRemove}
      timeZone="UTC"
    />
  );
}
