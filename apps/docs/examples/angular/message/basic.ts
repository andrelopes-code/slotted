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
        <span
          slAvatar
          name="Marta Silva"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Marta%20Silva&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          size="sm"
        ></span>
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
