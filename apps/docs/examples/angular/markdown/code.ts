import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';

@Component({
  selector: 'app-markdown-code',
  imports: [SlMarkdown],
  template: `<div slMarkdown size="md" [source]="source"></div>`,
})
export class MarkdownCode {
  protected readonly source = `Book a shipment with one call:

\`\`\`ts title="ship.ts" {2}
import { book } from '@northwind/logistics';
await book({ order: 48213, carrier: 'harbor-line' });
\`\`\`

The tracking events are listed with:

\`\`\`sh showLineNumbers
nw track --order 48213
nw track --order 48213 --since 24h
\`\`\``;
}
