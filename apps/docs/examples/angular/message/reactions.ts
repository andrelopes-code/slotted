import { Component, signal } from '@angular/core';
import {
  SlBubble,
  SlBubbleContent,
  SlBubbleReaction,
  SlBubbleReactions,
  SlMessage,
  SlMessageBody,
} from '@slotted/angular/message';

@Component({
  selector: 'app-message-reactions',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlBubbleReaction,
    SlBubbleReactions,
    SlMessage,
    SlMessageBody,
  ],
  template: `
    <article slMessage>
      <div slMessageBody>
        <div slBubble>
          <div slBubbleContent>The warehouse confirmed the new pickup window for Friday.</div>
          <div slBubbleReactions>
            <button slBubbleReaction [count]="confirmed() ? 4 : 3" [(pressed)]="confirmed">
              Confirmed
            </button>
            <button slBubbleReaction [count]="1">Needs review</button>
            <button slBubbleReaction [count]="2" [disabled]="true">Duplicate</button>
          </div>
        </div>
      </div>
    </article>
  `,
})
export class MessageReactionsExample {
  protected readonly confirmed = signal(true);
}
