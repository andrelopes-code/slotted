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
import {
  SlBubble,
  SlBubbleContent,
  SlMessage,
  SlMessageAuthor,
  SlMessageBody,
  SlMessageHeader,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

const FOLLOW_UPS = [
  {
    id: 'q5',
    own: true,
    author: 'Dana Reyes',
    text: 'Which warehouse holds the replacement stock?',
  },
  {
    id: 'a5',
    own: false,
    author: 'Dispatch assistant',
    text: 'Rotterdam holds 40 units. Antwerp holds 12 and can ship by 06:00.',
  },
  {
    id: 'q6',
    own: true,
    author: 'Dana Reyes',
    text: 'Reserve the 40 units for order NW-20418.',
  },
  {
    id: 'a6',
    own: false,
    author: 'Dispatch assistant',
    text: 'Reserved. The pick list prints at 05:30.',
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
  selector: 'app-message-scroller-anchor',
  imports: [
    SlBubble,
    SlBubbleContent,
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
      <button slButton size="sm" [disabled]="sent() === 2" (click)="send()">
        Send the next question
      </button>

      <div slAspectRatio ratio="square">
        <div slMessageScroller [peek]="48" [scrollMargin]="8">
          <div slMessageScrollerViewport>
            <div slMessageScrollerContent>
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
export class MessageScrollerAnchorExample {
  protected readonly sent = signal(0);
  protected readonly rows = computed(() => [...ROWS, ...FOLLOW_UPS.slice(0, this.sent() * 2)]);

  protected send() {
    this.sent.update((value) => value + 1);
  }
}
