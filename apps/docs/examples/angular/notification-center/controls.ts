import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlNotificationActions, SlNotificationCenter } from '@slotted/angular/notification-center';
import type {
  NotificationCenterControls,
  NotificationItem,
} from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const items: NotificationItem[] = [
  {
    key: 'shp-9841',
    title: 'Shipment SHP-9841 left Seattle',
    time: '2026-09-17T07:05:00Z',
    read: false,
    tone: 'info',
    data: 'View shipment',
  },
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T09:55:00Z',
    read: true,
    tone: 'success',
    data: 'View order',
  },
];

const values: NotificationCenterControls[] = ['both', 'read', 'dismiss', 'none'];

@Component({
  selector: 'app-notification-center-controls',
  imports: [SlButton, SlNotificationActions, SlNotificationCenter, SlStack, SlText],
  template: `
    <div slStack [gap]="8">
      @for (value of values; track value) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">controls="{{ value }}"</p>
          <section
            slNotificationCenter
            timeZone="UTC"
            [controls]="value"
            [items]="items"
            [now]="now"
          >
            <ng-template slNotificationActions let-item>
              <button slButton size="sm" tone="secondary" variant="outline">{{ item.data }}</button>
            </ng-template>
          </section>
        </div>
      }
    </div>
  `,
})
export class NotificationCenterControlsExample {
  protected readonly items = items;
  protected readonly values = values;
  protected readonly now = now;
}
