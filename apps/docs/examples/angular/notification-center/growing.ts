import { Component, signal } from '@angular/core';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const firstPage: NotificationItem[] = [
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
];

const secondPage: NotificationItem[] = [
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

@Component({
  selector: 'app-notification-center-growing',
  imports: [SlNotificationCenter, SlStack, SlText],
  template: `
    <div slStack [gap]="8">
      @for (mode of modes; track mode.growing) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ mode.caption }}</p>
          <section
            slNotificationCenter
            timeZone="UTC"
            [count]="total"
            [growing]="complete(mode.growing) ? 'none' : mode.growing"
            [items]="items()[mode.growing]"
            [loading]="loading()[mode.growing]"
            [now]="now"
            (loadMoreRequest)="handleLoadMore(mode.growing)"
          ></section>
        </div>
      }
    </div>
  `,
})
export class NotificationCenterGrowingExample {
  protected readonly modes = [
    { growing: 'button', caption: 'growing="button": Load more asks for the next page' },
    {
      growing: 'scroll',
      caption: 'growing="scroll": the end of the list in view asks for it',
    },
  ] as const;

  protected readonly items = signal({ button: firstPage, scroll: firstPage });
  protected readonly loading = signal({ button: false, scroll: false });
  protected readonly total = firstPage.length + secondPage.length;
  protected readonly now = now;

  protected complete(mode: Mode) {
    return this.items()[mode].length > firstPage.length;
  }

  protected handleLoadMore(mode: Mode) {
    if (this.loading()[mode]) return;
    this.loading.update((state) => ({ ...state, [mode]: true }));
    setTimeout(() => {
      this.items.update((state) => ({ ...state, [mode]: [...firstPage, ...secondPage] }));
      this.loading.update((state) => ({ ...state, [mode]: false }));
    }, 1200);
  }
}

type Mode = 'button' | 'scroll';
