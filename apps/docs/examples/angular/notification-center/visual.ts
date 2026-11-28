import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlNotificationCenter, SlNotificationVisual } from '@slotted/angular/notification-center';
import type { NotificationItem } from '@slotted/angular/notification-center';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const people: NotificationItem[] = [
  {
    key: 'cmt-1',
    title: 'Priya Raman commented on TCK-10493',
    time: '2026-09-17T09:10:00Z',
    read: false,
    data: { name: 'Priya Raman', tone: 'accent' },
  },
  {
    key: 'asg-1',
    title: 'Daniel Okafor assigned you TCK-10492',
    time: '2026-09-17T06:40:00Z',
    read: true,
    data: { name: 'Daniel Okafor', tone: 'secondary' },
  },
];

const tones: NotificationItem[] = [
  {
    key: 'accent',
    title: 'Weekly sales report is ready',
    time: '2026-09-17T09:50:00Z',
    read: false,
    tone: 'accent',
  },
  {
    key: 'secondary',
    title: 'Seattle warehouse maintenance ended',
    time: '2026-09-17T09:30:00Z',
    read: false,
    tone: 'secondary',
  },
  {
    key: 'info',
    title: 'Shipment SHP-9841 left Seattle',
    time: '2026-09-17T09:10:00Z',
    read: false,
    tone: 'info',
  },
  {
    key: 'success',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T08:50:00Z',
    read: false,
    tone: 'success',
  },
  {
    key: 'warning',
    title: 'Invoice INV-2891 is 14 days overdue',
    time: '2026-09-17T08:20:00Z',
    read: false,
    tone: 'warning',
  },
  {
    key: 'danger',
    title: 'Cycle count differs on Chai',
    time: '2026-09-17T07:30:00Z',
    read: false,
    tone: 'danger',
  },
];

const plain: NotificationItem[] = [
  { key: 'price-list', title: 'Price list updated', time: '2026-09-16T12:00:00Z', read: false },
];

@Component({
  selector: 'app-notification-center-visual',
  imports: [SlAvatar, SlNotificationCenter, SlNotificationVisual, SlStack, SlText],
  template: `
    <div slStack [gap]="8">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">visual: the consumer’s avatar</p>
        <section slNotificationCenter timeZone="UTC" [items]="people" [now]="now">
          <ng-template slNotificationVisual let-item>
            <span
              slAvatar
              decorative
              shape="circle"
              size="sm"
              [name]="item.data.name"
              [tone]="item.data.tone"
            ></span>
          </ng-template>
        </section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">tone with no visual: the glyph of each of the six tones</p>
        <section slNotificationCenter timeZone="UTC" [items]="tones" [now]="now"></section>
      </div>

      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">neither: the words take the column</p>
        <section slNotificationCenter timeZone="UTC" [items]="plain" [now]="now"></section>
      </div>
    </div>
  `,
})
export class NotificationCenterVisualExample {
  protected readonly people = people;
  protected readonly tones = tones;
  protected readonly plain = plain;
  protected readonly now = now;
}
