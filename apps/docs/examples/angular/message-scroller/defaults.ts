import { Component } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import {
  provideMessageScrollerDefaults,
  SlMessageScroller,
  SlMessageScrollerContent,
  SlMessageScrollerItem,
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
  selector: 'app-message-scroller-defaults',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlMessage,
    SlMessageAuthor,
    SlMessageBody,
    SlMessageHeader,
    SlStack,
    SlAspectRatio,
    SlMessageScroller,
    SlMessageScrollerContent,
    SlMessageScrollerItem,
    SlMessageScrollerViewport,
  ],
  providers: [provideMessageScrollerDefaults({ defaultPosition: 'end' })],
  template: `
    <div slStack [gap]="3">
      <div slAspectRatio ratio="landscape">
        <div slMessageScroller>
          <div slMessageScrollerViewport aria-label="Opens at the end">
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
            </div>
          </div>
        </div>
      </div>

      <div slAspectRatio ratio="landscape">
        <div slMessageScroller defaultPosition="start">
          <div slMessageScrollerViewport aria-label="Opens at the start">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class MessageScrollerDefaultsExample {
  protected readonly rows = ROWS;
}
