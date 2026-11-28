import { Component } from '@angular/core';
import {
  provideNotificationCenterDefaults,
  SlNotificationCenter,
} from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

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

@Component({
  selector: 'app-notification-center-time',
  imports: [SlNotificationCenter, SlStack, SlText],
  providers: [
    provideNotificationCenterDefaults({ timeFormat: 'absolute', timeZone: 'America/Chicago' }),
  ],
  template: `
    <div slStack [gap]="8">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">From the provider: absolute, in Chicago</p>
        <section slNotificationCenter [items]="items" [now]="now"></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Stated on the center: relative</p>
        <section slNotificationCenter timeFormat="relative" [items]="items" [now]="now"></section>
      </div>
    </div>
  `,
})
export class NotificationCenterTimeExample {
  protected readonly items = items;
  protected readonly now = now;
}
