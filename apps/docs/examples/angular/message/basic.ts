import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import {
  SlBubble,
  SlBubbleContent,
  SlMessage,
  SlMessageAuthor,
  SlMessageAvatar,
  SlMessageBody,
  SlMessageHeader,
  SlMessageTime,
} from '@slotted/angular/message';

@Component({
  selector: 'app-message-basic',
  imports: [
    SlAvatar,
    SlBubble,
    SlBubbleContent,
    SlMessage,
    SlMessageAuthor,
    SlMessageAvatar,
    SlMessageBody,
    SlMessageHeader,
    SlMessageTime,
  ],
  template: `
    <article slMessage>
      <div slMessageAvatar>
        <span slAvatar name="Marta Silva" size="sm"></span>
      </div>
      <div slMessageBody>
        <div slMessageHeader>
          <span slMessageAuthor>Marta Silva</span>
          <time slMessageTime dateTime="2026-09-30T09:38">09:38</time>
        </div>
        <div slBubble>
          <div slBubbleContent>The payout for order 4821 arrives this afternoon.</div>
        </div>
      </div>
    </article>
  `,
})
export class MessageBasicExample {}
