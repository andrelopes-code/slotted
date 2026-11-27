import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-markdown-alerts',
  imports: [SlMarkdown, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slMarkdown size="md" [source]="alerts"></div>

      <p slText size="sm" tone="muted">alerts off</p>
      <div slMarkdown [alerts]="false" size="md" [source]="quote"></div>
    </div>
  `,
})
export class MarkdownAlerts {
  protected readonly alerts = `> [!NOTE]
> Pickups are scheduled in the order the requests arrive.

> [!TIP]
> Book before 14:00 to ship the same day.

> [!IMPORTANT]
> Orders above $10,000 need a second approver.

> [!WARNING]
> A pickup during a cycle count waits for the count to finish.

> [!CAUTION]
> Canceling a booking releases the reserved dock door.`;

  protected readonly quote = `> [!NOTE]
> Pickups are scheduled in the order the requests arrive.`;
}
