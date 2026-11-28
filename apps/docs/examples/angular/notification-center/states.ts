import { Component } from '@angular/core';
import {
  SlNotificationCenter,
  SlNotificationCenterEmpty,
} from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import {
  SlResultState,
  SlResultStateContent,
  SlResultStateDescription,
  SlResultStateTitle,
} from '@slotted/angular/result-state';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const allRead: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T09:55:00Z',
    read: true,
    tone: 'success',
  },
];

@Component({
  selector: 'app-notification-center-states',
  imports: [
    SlNotificationCenter,
    SlNotificationCenterEmpty,
    SlResultState,
    SlResultStateContent,
    SlResultStateDescription,
    SlResultStateTitle,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="8">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">loading, nothing loaded yet</p>
        <section slNotificationCenter loading timeZone="UTC" [items]="[]" [now]="now"></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Unread view with nothing unread</p>
        <section
          slNotificationCenter
          defaultView="unread"
          timeZone="UTC"
          [items]="allRead"
          [now]="now"
        ></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Own empty state</p>
        <section slNotificationCenter timeZone="UTC" [items]="[]" [now]="now">
          <section slNotificationCenterEmpty slResultState reach="inline" status="success">
            <div slResultStateContent>
              <div slResultStateTitle>No alerts today</div>
              <p slResultStateDescription>Orders, invoices and shipments are on schedule.</p>
            </div>
          </section>
        </section>
      </div>
    </div>
  `,
})
export class NotificationCenterStatesExample {
  protected readonly allRead = allRead;
  protected readonly now = now;
}
