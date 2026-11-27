import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlStatusIndicator } from '@slotted/angular/status-indicator';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-status-indicator-names',
  imports: [SlInline, SlStack, SlStatusIndicator, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3" align="center" justify="between">
        <p slText size="sm" tone="muted">Heard as &ldquo;Error&rdquo;</p>
        <span slStatusIndicator mark="icon" status="danger"></span>
      </div>
      <div slInline [gap]="3" align="center" justify="between">
        <p slText size="sm" tone="muted">Heard as &ldquo;Payment declined&rdquo;</p>
        <span slStatusIndicator label="Payment declined" mark="icon" status="danger"></span>
      </div>
      <div slInline [gap]="3" align="center" justify="between">
        <p slText size="sm" tone="muted">Heard as &ldquo;Needs attention&rdquo;</p>
        <span
          slStatusIndicator
          mark="icon"
          [messages]="{ danger: 'Needs attention' }"
          status="danger"
        ></span>
      </div>
      <div slInline [gap]="3" align="center" justify="between">
        <p slText size="sm" tone="muted">Heard as &ldquo;Refund SO-20418 failed&rdquo;</p>
        <span slStatusIndicator mark="icon" status="danger">Refund SO-20418 failed</span>
      </div>
    </div>
  `,
})
export class StatusIndicatorNames {}
