import { Component } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import {
  SlMessageScroller,
  SlMessageScrollerContent,
  SlMessageScrollerItem,
  SlMessageScrollerJump,
  SlMessageScrollerUnread,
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

const READ = [
  { id: 'r1', author: 'Dana Reyes', text: 'Is the Antwerp transfer on track?' },
  { id: 'r2', author: 'Dispatch assistant', text: 'Yes. The truck left at 14:10.' },
  { id: 'r3', author: 'Dana Reyes', text: 'Tell me when it docks.' },
];

const UNREAD = [
  { id: 'u1', author: 'Dispatch assistant', text: 'The truck docked at door 2 at 16:25.' },
  { id: 'u2', author: 'Dispatch assistant', text: 'Receiving counted 18 of 18 pallets.' },
];

@Component({
  selector: 'app-message-scroller-unread',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlMessage,
    SlMessageAuthor,
    SlMessageBody,
    SlMessageHeader,
    SlMessageScrollerUnread,
    SlAspectRatio,
    SlMessageScroller,
    SlMessageScrollerContent,
    SlMessageScrollerItem,
    SlMessageScrollerJump,
    SlMessageScrollerViewport,
  ],
  template: `
    <div slAspectRatio ratio="landscape">
      <div slMessageScroller defaultPosition="start">
        <div slMessageScrollerViewport>
          <div slMessageScrollerContent>
            @for (row of read; track row.id) {
              <div slMessageScrollerItem [messageId]="row.id">
                <article slMessage>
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

            <div slMessageScrollerItem>
              <div slMessageScrollerUnread>2 new since 15:00</div>
            </div>

            @for (row of unread; track row.id) {
              <div slMessageScrollerItem [messageId]="row.id">
                <article slMessage>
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
  `,
})
export class MessageScrollerUnreadExample {
  protected readonly read = READ;
  protected readonly unread = UNREAD;
}
