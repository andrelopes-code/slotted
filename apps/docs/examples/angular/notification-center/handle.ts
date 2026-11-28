import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type {
  NotificationCenterReadRequest,
  NotificationItem,
} from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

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

@Component({
  selector: 'app-notification-center-handle',
  imports: [SlButton, SlInline, SlNotificationCenter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="2">
        <button slButton size="sm" variant="outline" (click)="center.focus()">
          Focus the first article
        </button>
        <button slButton size="sm" variant="outline" (click)="center.markAllRead()">
          Mark all read
        </button>
      </div>
      <p slText size="sm" tone="muted">Unread reported by the center: {{ unread() }}</p>

      <section
        #center="slNotificationCenter"
        slNotificationCenter
        timeZone="UTC"
        [items]="items()"
        [now]="now"
        (readRequest)="handleReadChange($event)"
        (unreadChange)="unread.set($event)"
      ></section>
    </div>
  `,
})
export class NotificationCenterHandleExample {
  protected readonly items = signal(initial);
  protected readonly unread = signal(initial.length);
  protected readonly now = now;

  protected handleReadChange(request: NotificationCenterReadRequest) {
    this.items.update((current) =>
      current.map((item) =>
        request.keys.includes(item.key) ? { ...item, read: request.read } : item,
      ),
    );
  }
}
