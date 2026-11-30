import { Component, computed, effect, signal } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import {
  SlMessageScroller,
  SlMessageScrollerContent,
  SlMessageScrollerItem,
  SlMessageScrollerJump,
  SlMessageScrollerLoader,
  SlMessageScrollerViewport,
} from '@slotted/angular/message-scroller';
import {
  SlBubble,
  SlBubbleContent,
  SlMessage,
  SlMessageAuthor,
  SlMessageBody,
  SlMessageHeader,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const OLDER = [
  [
    {
      id: 'o1',
      own: true,
      author: 'Dana Reyes',
      text: 'Ticket 4821: exports come back empty for one customer.',
    },
    {
      id: 'o2',
      own: false,
      author: 'Dispatch assistant',
      text: 'Each job finished with zero rows. Only workspace ws-3311 shows the pattern.',
    },
  ],
  [
    {
      id: 'p1',
      own: true,
      author: 'Dana Reyes',
      text: 'Did the carrier change its pickup window this month?',
    },
    {
      id: 'p2',
      own: false,
      author: 'Dispatch assistant',
      text: 'Yes. Harbor Freight moved the Rotterdam pickup from 18:00 to 17:30 on the 3rd.',
    },
  ],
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
  selector: 'app-message-scroller-history',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlMessage,
    SlMessageAuthor,
    SlMessageBody,
    SlMessageHeader,
    SlMessageScrollerLoader,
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
      <p slText size="sm" tone="muted">Earlier messages loaded: {{ loaded() }} of {{ total }}</p>

      <div slAspectRatio ratio="square">
        <div slMessageScroller defaultPosition="end" (reachStart)="reachStart()">
          <div slMessageScrollerViewport>
            <div slMessageScrollerContent>
              @if (loading()) {
                <div slMessageScrollerLoader></div>
              }
              @for (row of rows(); track row.id) {
                <div slMessageScrollerItem [messageId]="row.id" [anchor]="row.own">
                  <article slMessage [align]="row.own ? 'end' : 'start'">
                    <div slMessageBody>
                      <div slMessageHeader>
                        <span slMessageAuthor>{{ row.author }}</span>
                      </div>
                      <div slBubble>
                        <div slBubbleContent>{{ row.text }}</div>
                      </div>
                    </div>
                  </article>
                </div>
              }
            </div>
          </div>
          <button slMessageScrollerJump></button>
        </div>
      </div>
    </div>
  `,
})
export class MessageScrollerHistoryExample {
  protected readonly total = OLDER.length;
  protected readonly loaded = signal(0);
  protected readonly loading = signal(false);
  protected readonly rows = computed(() => [
    ...OLDER.slice(0, this.loaded()).reverse().flat(),
    ...ROWS,
  ]);

  constructor() {
    effect((onCleanup) => {
      if (!this.loading()) return;
      const timer = window.setTimeout(() => {
        this.loaded.update((value) => value + 1);
        this.loading.set(false);
      }, 1200);
      onCleanup(() => window.clearTimeout(timer));
    });
  }

  protected reachStart() {
    if (!this.loading() && this.loaded() < OLDER.length) this.loading.set(true);
  }
}
