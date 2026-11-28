import { Component, computed, signal } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlLink } from '@slotted/angular/link';
import {
  SlNotificationCenter,
  SlNotificationCenterFooter,
} from '@slotted/angular/notification-center';
import type {
  NotificationCenterReadRequest,
  NotificationItem,
} from '@slotted/angular/notification-center';
import {
  SlPopover,
  SlPopoverContent,
  SlPopoverLayer,
  SlPopoverTrigger,
} from '@slotted/angular/popover';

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

@Component({
  selector: 'app-notification-center-popover',
  imports: [
    SlGlyph,
    SlIconButton,
    SlLink,
    SlNotificationCenter,
    SlNotificationCenterFooter,
    SlPopover,
    SlPopoverContent,
    SlPopoverLayer,
    SlPopoverTrigger,
  ],
  template: `
    <ng-container slPopover align="end" side="bottom" size="lg">
      <button
        slIconButton
        slPopoverTrigger
        variant="outline"
        [attr.aria-label]="'Notifications, ' + unread() + ' unread'"
      >
        <svg slGlyph name="bell"></svg>
      </button>
      <ng-template slPopoverLayer>
        <div slPopoverContent aria-label="Notifications">
          <section
            slNotificationCenter
            level="3"
            size="sm"
            timeZone="UTC"
            [items]="items()"
            [now]="now"
            (readRequest)="handleReadChange($event)"
          >
            <div slNotificationCenterFooter>
              <a slLink href="#notifications">See all notifications</a>
            </div>
          </section>
        </div>
      </ng-template>
    </ng-container>
  `,
})
export class NotificationCenterPopoverExample {
  protected readonly items = signal(initial);
  protected readonly unread = computed(() => this.items().filter((item) => !item.read).length);
  protected readonly now = now;

  protected handleReadChange(request: NotificationCenterReadRequest) {
    this.items.update((current) =>
      current.map((item) =>
        request.keys.includes(item.key) ? { ...item, read: request.read } : item,
      ),
    );
  }
}
