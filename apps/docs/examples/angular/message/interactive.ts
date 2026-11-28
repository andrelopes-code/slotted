import { Component, signal } from '@angular/core';
import { SlBubble, SlBubbleContent } from '@slotted/angular/message';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-message-interactive',
  imports: [SlBubble, SlBubbleContent, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <p slText size="sm" tone="muted">{{ choice() }}</p>
      <div slInline [gap]="2">
        <div slBubble variant="outline" tone="accent">
          <button
            slBubbleContent
            type="button"
            (click)="choice.set('Chosen: resend both payouts now.')"
          >
            Resend both payouts now
          </button>
        </div>
        <div slBubble variant="outline" tone="accent">
          <button
            slBubbleContent
            type="button"
            (click)="choice.set('Chosen: wait for the bank statement.')"
          >
            Wait for the statement
          </button>
        </div>
      </div>
      <div slBubble>
        <a slBubbleContent href="#payout-7731">Open payout 7731</a>
      </div>
    </div>
  `,
})
export class MessageInteractiveExample {
  protected readonly choice = signal('No reply chosen yet.');
}
