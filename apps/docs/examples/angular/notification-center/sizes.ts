import { Component } from '@angular/core';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const items: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    description: 'Exotic Liquids confirmed delivery for October 14.',
    time: '2026-09-17T09:55:00Z',
    read: false,
    tone: 'success',
  },
  {
    key: 'inv-2891',
    title: 'Invoice INV-2891 is 14 days overdue',
    time: '2026-09-17T08:20:00Z',
    read: true,
    tone: 'warning',
  },
];

@Component({
  selector: 'app-notification-center-sizes',
  imports: [SlNotificationCenter, SlStack, SlText],
  template: `
    <div slStack [gap]="8">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">size="md" level="2": a page</p>
        <section slNotificationCenter timeZone="UTC" [items]="items" [now]="now"></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">size="sm" level="4": a popover under an h3</p>
        <section
          slNotificationCenter
          level="4"
          size="sm"
          timeZone="UTC"
          [items]="items"
          [now]="now"
        ></section>
      </div>
    </div>
  `,
})
export class NotificationCenterSizesExample {
  protected readonly items = items;
  protected readonly now = now;
}
