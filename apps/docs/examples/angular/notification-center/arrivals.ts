import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlNotificationCenter } from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const current: NotificationItem[] = [
  {
    key: 'so-1842',
    title: 'SO-1842 partially fulfilled',
    time: '2026-09-17T08:20:00Z',
    read: false,
    tone: 'warning',
  },
  {
    key: 'tck-10492',
    title: 'Daniel Okafor assigned you TCK-10492',
    time: '2026-09-17T06:40:00Z',
    read: false,
    tone: 'accent',
  },
];

const arriving: NotificationItem[] = [
  {
    key: 'so-1844',
    title: 'New order SO-1844 received',
    description: 'Meridian Controls Group, 3 lines, $18,900.00.',
    time: '2026-09-17T10:18:00Z',
    read: false,
    tone: 'info',
  },
  {
    key: 'tck-10493',
    title: 'Priya Raman commented on TCK-10493',
    time: '2026-09-17T10:19:00Z',
    read: false,
    tone: 'secondary',
  },
];

@Component({
  selector: 'app-notification-center-arrivals',
  imports: [SlButton, SlInline, SlNotificationCenter, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline>
        <button
          slButton
          size="sm"
          variant="outline"
          [disabled]="scheduled()"
          (click)="handleDeliver()"
        >
          Deliver two notifications in 5 seconds
        </button>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">arrivals="hold": focus an article before they arrive</p>
        <section
          slNotificationCenter
          arrivals="hold"
          timeZone="UTC"
          [items]="items()"
          [now]="now"
        ></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">
          arrivals="show": the new rows show at once, whatever has focus
        </p>
        <section
          slNotificationCenter
          arrivals="show"
          timeZone="UTC"
          [items]="items()"
          [now]="now"
        ></section>
      </div>
    </div>
  `,
})
export class NotificationCenterArrivalsExample {
  protected readonly items = signal(current);
  protected readonly scheduled = signal(false);
  protected readonly now = now;

  protected handleDeliver() {
    this.scheduled.set(true);
    setTimeout(() => this.items.set([...arriving, ...current]), 5000);
  }
}
