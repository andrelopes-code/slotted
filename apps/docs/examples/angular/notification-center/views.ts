import { Component, signal } from '@angular/core';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import type { ChangeRequest } from '@slotted/core/state';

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

@Component({
  selector: 'app-notification-center-views',
  imports: [SlNotificationCenter, SlStack, SlText],
  template: `
    <div slStack [gap]="8">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Built-in views, opening on Unread</p>
        <section
          slNotificationCenter
          defaultView="unread"
          timeZone="UTC"
          [items]="items"
          [now]="now"
        ></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Own views, controlled; Archived is refused</p>
        <section
          slNotificationCenter
          timeZone="UTC"
          [items]="view() === 'mentions' ? mentions : items"
          [now]="now"
          [views]="views"
          [(view)]="view"
          (viewChangeRequest)="handleViewRequest($event)"
        ></section>
      </div>
    </div>
  `,
})
export class NotificationCenterViewsExample {
  protected readonly items = items;
  protected readonly mentions = mentions;
  protected readonly views = views;
  protected readonly now = now;
  protected readonly view = signal<string | undefined>('all');

  protected handleViewRequest(request: ChangeRequest<string | undefined>) {
    if (request.value === 'archived') {
      request.cancel();
    }
  }
}
