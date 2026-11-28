import { Component, computed, effect, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlBubble,
  SlBubbleCaret,
  SlBubbleContent,
  SlBubbleStream,
  SlBubbleTyping,
  SlMessage,
  SlMessageBody,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

const ARRIVALS = [
  'Payout 7731',
  'Payout 7731 was returned by the bank',
  'Payout 7731 was returned by the bank with error R03, which means that no account matches',
  'Payout 7731 was returned by the bank with error R03, which means that no account matches the IBAN on file. Send the new IBAN to finance to resubmit the payout.',
];

@Component({
  selector: 'app-message-streaming',
  imports: [
    SlBubble,
    SlBubbleCaret,
    SlBubbleContent,
    SlBubbleStream,
    SlBubbleTyping,
    SlButton,
    SlInline,
    SlMessage,
    SlMessageBody,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <article slMessage>
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              <span slBubbleTyping aria-label="Marta is typing"></span>
            </div>
          </div>
        </div>
      </article>
      <article slMessage [status]="done() ? undefined : 'streaming'">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>
              <span slBubbleStream [text]="text()"></span>
              @if (!done()) {
                <span slBubbleCaret></span>
              }
            </div>
          </div>
        </div>
      </article>
      <div slInline>
        <button slButton variant="outline" size="sm" (click)="replay()">Replay</button>
      </div>
    </div>
  `,
})
export class MessageStreamingExample {
  protected readonly received = signal(1);
  protected readonly text = computed(() => ARRIVALS[this.received() - 1] ?? '');
  protected readonly done = computed(() => this.received() >= ARRIVALS.length);

  constructor() {
    effect((onCleanup) => {
      const received = this.received();
      if (received >= ARRIVALS.length) return;

      const timer = setTimeout(() => {
        this.received.set(received + 1);
      }, 900);
      onCleanup(() => {
        clearTimeout(timer);
      });
    });
  }

  protected replay() {
    this.received.set(1);
  }
}
