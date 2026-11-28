import { Component, signal } from '@angular/core';
import {
  SlBubble,
  SlBubbleContent,
  SlBubbleQuote,
  SlMessage,
  SlMessageBody,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-message-quote',
  imports: [SlBubble, SlBubbleContent, SlBubbleQuote, SlMessage, SlMessageBody, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <article slMessage align="end">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              <button slBubbleQuote type="button" author="Marta Silva" (click)="jumped.set(true)">
                The destination account does not exist at the bank.
              </button>
              Send me the IBAN when it arrives.
            </div>
          </div>
        </div>
      </article>
      <p slText size="sm" tone="muted">
        {{
          jumped() ? 'The scroller would now show the quoted message.' : 'Press the quote to jump.'
        }}
      </p>
      <article slMessage>
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              <div slBubbleQuote author="You">Send me the IBAN when it arrives.</div>
              It arrives this afternoon.
            </div>
          </div>
        </div>
      </article>
    </div>
  `,
})
export class MessageQuoteExample {
  protected readonly jumped = signal(false);
}
