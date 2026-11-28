import { Component, signal } from '@angular/core';
import { SlBubble, SlBubbleContent } from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-clamp',
  imports: [SlBubble, SlBubbleContent, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slBubble [maxLines]="3">
        <div slBubbleContent>{{ report }}</div>
      </div>
      <div slBubble [maxLines]="3" [(revealed)]="open">
        <div slBubbleContent>{{ report }}</div>
      </div>
    </div>
  `,
})
export class MessageClampExample {
  protected readonly report =
    'Payout 7731 was returned by the bank with error R03. The IBAN on file does not match any account, ' +
    'so the credit never reached supplier 3310. Finance resubmitted the payout on 29 September after ' +
    'confirming the new IBAN by phone, and the bank accepted the file at 16:20. The credit is expected ' +
    'on the next business day. Invoice 5502 stays open until the credit appears on the statement.';
  protected readonly open = signal(true);
}
