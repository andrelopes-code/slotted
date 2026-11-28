import { Component } from '@angular/core';
import { SlBubble, SlBubbleContent } from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-painting',
  imports: [SlBubble, SlBubbleContent, SlStack],
  template: `
    <div slStack [gap]="3">
      <div slBubble variant="solid" tone="accent">
        <div slBubbleContent>Solid accent: order 4821 is ready to ship.</div>
      </div>
      <div slBubble variant="soft" tone="secondary">
        <div slBubbleContent>Soft secondary: the carrier confirmed pickup at 14:00.</div>
      </div>
      <div slBubble variant="outline" tone="info">
        <div slBubbleContent>Outline info: the customs form was attached to the shipment.</div>
      </div>
      <div slBubble variant="plain" tone="success">
        <div slBubbleContent>Plain success: payout 7731 settled with the bank.</div>
      </div>
      <div slBubble variant="soft" tone="warning">
        <div slBubbleContent>Soft warning: stock for SKU 2208 falls below its reorder point.</div>
      </div>
      <div slBubble variant="solid" tone="danger">
        <div slBubbleContent>Solid danger: step 5 failed and the worker did not come back.</div>
      </div>
    </div>
  `,
})
export class MessagePaintingExample {}
