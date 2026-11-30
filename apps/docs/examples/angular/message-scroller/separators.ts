import { Component } from '@angular/core';
import { SlAspectRatio } from '@slotted/angular/aspect-ratio';
import {
  SlMessageScroller,
  SlMessageScrollerContent,
  SlMessageScrollerItem,
  SlMessageScrollerJump,
  SlMessageScrollerSeparator,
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

const ITEMS = [
  { id: 's1', kind: 'day', text: 'Yesterday' },
  {
    id: 'm1',
    kind: 'message',
    author: 'Dana Reyes',
    text: 'Count the returns bay before the shift ends.',
  },
  {
    id: 'm2',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'The count finished at 21:10. Two cartons carry no label.',
  },
  { id: 'm3', kind: 'message', author: 'Dana Reyes', text: 'Hold both cartons for inspection.' },
  {
    id: 'm4',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Both cartons moved to the quarantine rack in aisle 9.',
  },
  { id: 's2', kind: 'note', text: 'Night shift took over at 22:00' },
  {
    id: 'm5',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Night shift confirmed the quarantine rack is sealed.',
  },
  { id: 's3', kind: 'day', text: 'Today' },
  {
    id: 'm6',
    kind: 'message',
    author: 'Dana Reyes',
    text: 'Open the inspection for the two cartons.',
  },
  {
    id: 'm7',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Inspection INS-3302 opened at 07:45.',
  },
  { id: 'm8', kind: 'message', author: 'Dana Reyes', text: 'Assign it to the quality team.' },
  {
    id: 'm9',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Assigned to the quality team, due at 12:00.',
  },
];

@Component({
  selector: 'app-message-scroller-separators',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlMessage,
    SlMessageAuthor,
    SlMessageBody,
    SlMessageHeader,
    SlMessageScrollerSeparator,
    SlAspectRatio,
    SlMessageScroller,
    SlMessageScrollerContent,
    SlMessageScrollerItem,
    SlMessageScrollerJump,
    SlMessageScrollerViewport,
  ],
  template: `
    <div slAspectRatio ratio="square">
      <div slMessageScroller defaultPosition="start">
        <div slMessageScrollerViewport>
          <div slMessageScrollerContent>
            @for (item of items; track item.id) {
              <div slMessageScrollerItem>
                @if (item.kind === 'message') {
                  <article slMessage>
                    <div slMessageBody>
                      <div slMessageHeader>
                        <span slMessageAuthor>{{ item.author }}</span>
                      </div>
                      <div slBubble>
                        <div slBubbleContent>{{ item.text }}</div>
                      </div>
                    </div>
                  </article>
                } @else {
                  <div slMessageScrollerSeparator [sticky]="item.kind === 'day'">
                    {{ item.text }}
                  </div>
                }
              </div>
            }
          </div>
        </div>
        <button slMessageScrollerJump></button>
      </div>
    </div>
  `,
})
export class MessageScrollerSeparatorsExample {
  protected readonly items = ITEMS;
}
