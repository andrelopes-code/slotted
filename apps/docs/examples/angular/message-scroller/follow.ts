import { Component, computed, effect, signal } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import { SlButton } from '@slotted/angular/button';
import {
  SlMessageScroller,
  SlMessageScrollerContent,
  SlMessageScrollerItem,
  SlMessageScrollerJump,
  SlMessageScrollerViewport,
} from '@slotted/angular/message-scroller';
import {
  SlBubble,
  SlBubbleCaret,
  SlBubbleContent,
  SlBubbleStream,
  SlMessage,
  SlMessageAuthor,
  SlMessageBody,
  SlMessageHeader,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

const REPLY =
  'Pallet P-7731 reached the Rotterdam hub at 19:48. The temperature log stayed between -19 and -18 degrees C for the whole trip, so no quality hold is needed. The receiving team can release the pallet to the cold room.';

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
  selector: 'app-message-scroller-follow',
  imports: [
    SlBubble,
    SlBubbleCaret,
    SlBubbleContent,
    SlBubbleStream,
    SlMessage,
    SlMessageAuthor,
    SlMessageBody,
    SlMessageHeader,
    SlButton,
    SlStack,
    SlAspectRatio,
    SlMessageScroller,
    SlMessageScrollerContent,
    SlMessageScrollerItem,
    SlMessageScrollerJump,
    SlMessageScrollerViewport,
  ],
  template: `
    <div slStack [gap]="3">
      <button slButton size="sm" [disabled]="streaming()" (click)="stream()">Stream a reply</button>

      <div slAspectRatio ratio="square">
        <div slMessageScroller follow defaultPosition="end">
          <div slMessageScrollerViewport>
            <div slMessageScrollerContent>
              @for (row of rows; track row.id) {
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
              @if (length() !== null) {
                <div slMessageScrollerItem messageId="live">
                  <article slMessage [status]="streaming() ? 'streaming' : undefined">
                    <div slMessageBody>
                      <div slMessageHeader>
                        <span slMessageAuthor>Dispatch assistant</span>
                      </div>
                      <div slBubble>
                        <div slBubbleContent>
                          <span slBubbleStream [text]="text()"></span>
                          @if (streaming()) {
                            <span slBubbleCaret></span>
                          }
                        </div>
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
export class MessageScrollerFollowExample {
  protected readonly rows = ROWS;
  protected readonly length = signal<number | null>(null);
  protected readonly streaming = computed(() => {
    const length = this.length();
    return length !== null && length < REPLY.length;
  });
  protected readonly text = computed(() => REPLY.slice(0, this.length() ?? 0));

  constructor() {
    effect((onCleanup) => {
      if (!this.streaming()) return;
      const timer = window.setTimeout(() => this.length.update((value) => (value ?? 0) + 8), 60);
      onCleanup(() => window.clearTimeout(timer));
    });
  }

  protected stream() {
    this.length.set(8);
  }
}
