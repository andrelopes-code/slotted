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
import { SlText } from '@slotted/angular/typography';

const REPLY =
  'Pallet P-7731 reached the Rotterdam hub at 19:48. The temperature log stayed between -19 and -18 degrees C for the whole trip, so no quality hold is needed.';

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
  selector: 'app-message-scroller-busy',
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
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <button slButton size="sm" [disabled]="streaming()" (click)="stream()">Stream a reply</button>

      <p slText size="sm" tone="muted">aria-busy on the log: {{ streaming() }}</p>

      <div slAspectRatio ratio="square">
        <div
          slMessageScroller
          follow
          defaultPosition="end"
          [busy]="streaming()"
          [messages]="messages"
        >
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
export class MessageScrollerBusyExample {
  protected readonly messages = {
    busy: 'The dispatch assistant is replying',
    idle: 'The dispatch assistant finished replying',
    label: 'Dispatch conversation',
  };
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
      const timer = window.setTimeout(() => this.length.update((value) => (value ?? 0) + 8), 80);
      onCleanup(() => window.clearTimeout(timer));
    });
  }

  protected stream() {
    this.length.set(8);
  }
}
