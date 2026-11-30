import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import {
  provideMessageDefaults,
  SlBubble,
  SlBubbleContent,
  SlBubbleReaction,
  SlBubbleReactions,
  SlMessage,
  SlMessageAuthor,
  SlMessageAvatar,
  SlMessageBody,
  SlMessageHeader,
  SlMessageTime,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-thread',
  imports: [
    SlAvatar,
    SlBubble,
    SlBubbleContent,
    SlBubbleReaction,
    SlBubbleReactions,
    SlMessage,
    SlMessageAuthor,
    SlMessageAvatar,
    SlMessageBody,
    SlMessageHeader,
    SlMessageTime,
    SlStack,
  ],
  providers: [provideMessageDefaults({ layout: 'thread' })],
  template: `
    <div slStack [gap]="4">
      <article slMessage>
        <div slMessageAvatar>
          <span
            slAvatar
            name="Emily Parker"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Emily%20Parker&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          ></span>
        </div>
        <div slMessageBody>
          <div slMessageHeader>
            <span slMessageAuthor>Emily Parker</span>
            <time slMessageTime dateTime="2026-09-30T09:12">4 minutes ago</time>
          </div>
          <div slBubble>
            <div slBubbleContent>Can we name the SSO owner before the vendor review?</div>
            <div slBubbleReactions>
              <button slBubbleReaction [count]="3">Agree</button>
            </div>
          </div>
        </div>
      </article>
      <article slMessage>
        <div slMessageAvatar>
          <span
            slAvatar
            name="Tomas Berg"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Berg&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          ></span>
        </div>
        <div slMessageBody>
          <div slMessageHeader>
            <span slMessageAuthor>Tomas Berg</span>
            <time slMessageTime dateTime="2026-09-30T09:15">1 minute ago</time>
          </div>
          <div slBubble>
            <div slBubbleContent>Marta Silva owns it. I will add her to the review.</div>
          </div>
        </div>
      </article>
    </div>
  `,
})
export class MessageThreadExample {}
