import { Component, signal } from '@angular/core';
import {
  SlBubble,
  SlBubbleContent,
  SlBubbleMeta,
  SlBubbleRetry,
  SlMessage,
  SlMessageBody,
  SlMessageFooter,
  SlMessageReceipt,
  SlMessageTime,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-delivery',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlBubbleMeta,
    SlBubbleRetry,
    SlMessage,
    SlMessageBody,
    SlMessageFooter,
    SlMessageReceipt,
    SlMessageTime,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <article slMessage align="end" status="sending">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              Sending: the credit note for invoice 5502.
              <span slBubbleMeta>
                <time slMessageTime dateTime="2026-09-30T10:02">10:02</time>
                <span slMessageReceipt></span>
              </span>
            </div>
          </div>
        </div>
      </article>
      <article slMessage align="end" status="sent">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              Sent: the refund for order 4821 is approved.
              <span slBubbleMeta>
                <time slMessageTime dateTime="2026-09-30T10:03">10:03</time>
                <span slMessageReceipt></span>
              </span>
            </div>
          </div>
        </div>
      </article>
      <article slMessage align="end" status="delivered">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              Delivered: the shipment label is attached.
              <span slBubbleMeta>
                <time slMessageTime dateTime="2026-09-30T10:04">10:04</time>
                <span slMessageReceipt></span>
              </span>
            </div>
          </div>
        </div>
      </article>
      <article slMessage align="end" status="read">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              Read: the payout is back on the bank file.
              <span slBubbleMeta>
                <time slMessageTime dateTime="2026-09-30T10:05">10:05</time>
                <span slMessageReceipt></span>
              </span>
            </div>
          </div>
        </div>
      </article>
      <article
        slMessage
        align="end"
        [status]="failed() ? 'failed' : 'sending'"
        (retry)="failed.set(false)"
      >
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>The new IBAN for supplier 3310 is ready.</div>
            <button slBubbleRetry></button>
          </div>
          <div slMessageFooter>
            <span slMessageReceipt></span>
          </div>
        </div>
      </article>
    </div>
  `,
})
export class MessageDeliveryExample {
  protected readonly failed = signal(true);
}
