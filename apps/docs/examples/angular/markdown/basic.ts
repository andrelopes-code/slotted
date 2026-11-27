import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';

@Component({
  selector: 'app-markdown-basic',
  imports: [SlMarkdown],
  template: `<div slMarkdown [source]="source"></div>`,
})
export class MarkdownBasic {
  protected readonly source = `## Receiving a late pallet

A pallet that arrives after the **dock window** closes is *held* at the gate until a supervisor releases it. Log the arrival in the [receiving queue](/receiving/queue) before moving it.

- Scan the pallet label with \`scan --pallet\`.
- Check the count against the advance ship notice.
  - A difference above 2% goes to the supervisor.
- Photograph any damaged cartons.

> A held pallet blocks its dock door. Release it in the same shift.

---

Reviewed by the warehouse operations team.`;
}
