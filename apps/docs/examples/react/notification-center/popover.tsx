import { useState } from 'react';
import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Link } from '@slotted/react/link';
import { NotificationCenter } from '@slotted/react/notification-center';
import type {
  NotificationCenterReadChange,
  NotificationItem,
} from '@slotted/react/notification-center';
import { Popover, PopoverContent, PopoverLayer, PopoverTrigger } from '@slotted/react/popover';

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
    key: 'shp-9841',
    title: 'Shipment SHP-9841 left Seattle',
    time: '2026-09-17T07:05:00Z',
    read: true,
    tone: 'info',
  },
];

export default function NotificationCenterPopoverExample() {
  const [items, setItems] = useState(initial);
  const unread = items.filter((item) => !item.read).length;

  function handleReadChange({ keys, read }: NotificationCenterReadChange) {
    setItems((current) =>
      current.map((item) => (keys.includes(item.key) ? { ...item, read } : item)),
    );
  }

  return (
    <Popover align="end" side="bottom" size="lg">
      <PopoverTrigger
        render={(props) => (
          <IconButton {...props} aria-label={`Notifications, ${unread} unread`} variant="outline">
            <Glyph name="bell" />
          </IconButton>
        )}
      />
      <PopoverLayer>
        <PopoverContent aria-label="Notifications">
          <NotificationCenter
            footer={<Link href="#notifications">See all notifications</Link>}
            items={items}
            level="3"
            now={now}
            onReadChange={handleReadChange}
            size="sm"
            timeZone="UTC"
          />
        </PopoverContent>
      </PopoverLayer>
    </Popover>
  );
}
