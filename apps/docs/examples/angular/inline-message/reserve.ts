import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlInlineMessage } from '@slotted/angular/inline-message';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-inline-message-reserve',
  imports: [SlButton, SlInline, SlInlineMessage, SlStack, SlText],
  template: `
    <div slInline align="start" [gap]="8">
      <div slStack align="start" [gap]="3">
        <button slButton type="button" variant="outline">Check Rotterdam</button>
        <p slInlineMessage reserve tone="warning"></p>
        <span slText size="sm" tone="muted">Counted at 06:00</span>
      </div>
      <div slStack align="start" [gap]="3">
        <button slButton type="button" variant="outline">Check Antwerp</button>
        <p slInlineMessage reserve tone="warning">12 units, 28 short.</p>
        <span slText size="sm" tone="muted">Counted at 06:00</span>
      </div>
    </div>
  `,
})
export class InlineMessageReserve {}
