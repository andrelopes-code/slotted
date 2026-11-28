import { Component, computed, signal } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import { SlButton } from '@slotted/angular/button';
import {
  SlMessageScroller,
  SlMessageScrollerContent,
  SlMessageScrollerItem,
  SlMessageScrollerJump,
  SlMessageScrollerViewport,
} from '@slotted/angular/message-scroller';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const INCOMING = [
  {
    id: 'a5',
    own: false,
    author: 'Dispatch assistant',
    text: 'Harbor Freight confirmed the 19:00 pickup.',
  },
  {
    id: 'a6',
    own: false,
    author: 'Dispatch assistant',
    text: 'The Rotterdam dock released door 4 at 18:40.',
  },
  {
    id: 'a7',
    own: false,
    author: 'Dispatch assistant',
    text: 'Pallet P-7731 was loaded at 18:55.',
  },
];

const ROWS = [
  {
    id: 'q1',
    own: true,
    author: 'Dana Reyes',
    text: 'Which carrier missed the 17:30 pickup at the Rotterdam dock?',
  },
  {
    id: 'a1',
    own: false,
    author: 'Dispatch assistant',
    text: 'Harbor Freight. Three pallets for order NW-20418 were still on the dock at 17:42.',
  },
  {
    id: 'q2',
    own: true,
    author: 'Dana Reyes',
    text: 'Is the cold-chain pallet part of that group?',
  },
  {
    id: 'a2',
    own: false,
    author: 'Dispatch assistant',
    text: 'Yes. Pallet P-7731 holds frozen goods and left the cold room at 16:55, so it has 90 minutes of margin.',
  },
  { id: 'q3', own: true, author: 'Dana Reyes', text: 'Rebook it on the 19:00 truck.' },
  {
    id: 'a3',
    own: false,
    author: 'Dispatch assistant',
    text: 'Booked on the 19:00 truck under reference BK-5509. The carrier confirmed by email at 18:12.',
  },
  {
    id: 'q4',
    own: true,
    author: 'Dana Reyes',
    text: 'Tell the customer the delivery moves to tomorrow.',
  },
  {
    id: 'a4',
    own: false,
    author: 'Dispatch assistant',
    text: 'Alder Market was notified at 18:15. The new delivery window is 09:00 to 11:00.',
  },
];

@Component({
  selector: 'app-message-scroller-jump',
  imports: [
    SlButton,
    SlStack,
    SlAspectRatio,
    SlMessageScroller,
    SlMessageScrollerContent,
    SlMessageScrollerItem,
    SlMessageScrollerJump,
    SlMessageScrollerViewport,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <button slButton size="sm" [disabled]="received() === incomingCount" (click)="receive()">
        Receive a message
      </button>

      <div slAspectRatio ratio="square">
        <div slMessageScroller defaultPosition="end">
          <div slMessageScrollerViewport>
            <div slMessageScrollerContent>
              @for (row of rows(); track row.id) {
                <div slMessageScrollerItem [messageId]="row.id" [anchor]="row.own">
                  <p slText size="sm" weight="semibold">{{ row.author }}</p>
                  <p slText size="sm">{{ row.text }}</p>
                </div>
              }
            </div>
          </div>
          <button slMessageScrollerJump direction="start" behavior="instant"></button>
          <button slMessageScrollerJump></button>
        </div>
      </div>
    </div>
  `,
})
export class MessageScrollerJumpExample {
  protected readonly incomingCount = INCOMING.length;
  protected readonly received = signal(0);
  protected readonly rows = computed(() => [...ROWS, ...INCOMING.slice(0, this.received())]);

  protected receive() {
    this.received.update((value) => value + 1);
  }
}
