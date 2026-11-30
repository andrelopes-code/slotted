import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInlineMessage } from '@slotted/angular/inline-message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-inline-message-wiring',
  imports: [SlButton, SlInlineMessage, SlStack],
  template: `
    <div slStack align="start" [gap]="3">
      <button slButton type="button" [attr.aria-describedby]="message.messageId">
        Publish catalog
      </button>
      <p slInlineMessage #message="slInlineMessage" tone="warning">
        3 products have no price and stay hidden.
      </p>
    </div>
  `,
})
export class InlineMessageWiring {}
