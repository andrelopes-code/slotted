import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import {
  SlBubble,
  SlBubbleContent,
  SlBubbleMeta,
  SlMessage,
  SlMessageAvatar,
  SlMessageBody,
  SlMessageGroup,
  SlMessageReceipt,
  SlMessageTime,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-conversation',
  imports: [
    SlAvatar,
    SlBubble,
    SlBubbleContent,
    SlBubbleMeta,
    SlMessage,
    SlMessageAvatar,
    SlMessageBody,
    SlMessageGroup,
    SlMessageReceipt,
    SlMessageTime,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <div slMessageGroup>
        <article slMessage>
          <div slMessageBody>
            <div slBubble>
              <div slBubbleContent>Tuesday's payout came back with error R03.</div>
            </div>
          </div>
        </article>
        <article slMessage>
          <div slMessageBody>
            <div slBubble>
              <div slBubbleContent>The destination account does not exist at the bank.</div>
            </div>
          </div>
        </article>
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
            <div slBubble>
              <div slBubbleContent>Send me the new IBAN and I will resubmit it today.</div>
            </div>
          </div>
        </article>
      </div>
      <article slMessage align="end" status="read">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              Understood. The finance team will send it before noon.
              <span slBubbleMeta>
                <time slMessageTime dateTime="2026-09-30T09:41">09:41</time>
                <span slMessageReceipt></span>
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  `,
})
export class MessageConversationExample {}
