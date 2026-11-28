import { Component, input, signal } from '@angular/core';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type {
  NotificationCenterGrowing,
  NotificationItem,
} from '@slotted/angular/notification-center';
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
  selector: 'app-notification-center-growing-paged',
  imports: [SlNotificationCenter],
  template: `
    <section
      slNotificationCenter
      timeZone="UTC"
      [count]="total"
      [growing]="complete() ? 'none' : growing()"
      [items]="items()"
      [loading]="loading()"
      [now]="now"
      (loadMoreRequest)="handleLoadMore()"
    ></section>
  `,
})
class Paged {
  readonly growing = input.required<Exclude<NotificationCenterGrowing, 'none'>>();

  protected readonly items = signal(firstPage);
  protected readonly loading = signal(false);
  protected readonly complete = () => this.items().length > firstPage.length;
  protected readonly total = firstPage.length + secondPage.length;
  protected readonly now = now;

  protected handleLoadMore() {
    if (this.loading()) return;
    this.loading.set(true);
    setTimeout(() => {
      this.items.set([...firstPage, ...secondPage]);
      this.loading.set(false);
    }, 1200);
  }
}

@Component({
  selector: 'app-notification-center-growing',
  imports: [Paged, SlStack, SlText],
  template: `
    <div slStack [gap]="8">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">growing="button": Load more asks for the next page</p>
        <app-notification-center-growing-paged growing="button" />
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">
          growing="scroll": the end of the list in view asks for it
        </p>
        <app-notification-center-growing-paged growing="scroll" />
      </div>
    </div>
  `,
})
export class NotificationCenterGrowingExample {}
