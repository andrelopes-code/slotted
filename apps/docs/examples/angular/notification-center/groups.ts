import { Component } from '@angular/core';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';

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

function dayOf(item: NotificationItem) {
  return String(item.time) >= '2026-09-17' ? 'Today' : 'Yesterday';
}

@Component({
  selector: 'app-notification-center-groups',
  imports: [SlNotificationCenter],
  template: `
    <section
      slNotificationCenter
      timeZone="UTC"
      [groupBy]="dayOf"
      [items]="items"
      [now]="now"
    ></section>
  `,
})
export class NotificationCenterGroupsExample {
  protected readonly items = items;
  protected readonly now = now;
  protected readonly dayOf = dayOf;
}
