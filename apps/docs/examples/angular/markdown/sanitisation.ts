import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import type { MarkdownNode } from '@slotted/core/markdown';

@Component({
  selector: 'app-markdown-sanitisation',
  imports: [SlMarkdown, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <p slText size="sm" tone="muted">Default policy</p>
      <div slMarkdown size="md" [source]="source"></div>

      <p slText size="sm" tone="muted">allow with unwrapDisallowed</p>
      <div slMarkdown [allow]="allow" size="md" [tree]="tree" unwrapDisallowed></div>
    </div>
  `,
})
export class MarkdownSanitisation {
  protected readonly source = `A message from the supplier portal:

<script>alert('x')</script>

[Download the invoice](javascript:alert(document.cookie)) ![company logo](data:image/svg+xml;base64,AAAA)

A valid link: [shipping terms](https://northwind.example/terms).`;

  protected readonly allow = ['paragraph', 'text', 'emphasis', 'strong', 'link'];

  protected readonly tree: MarkdownNode = {
    type: 'root',
    children: [
      { type: 'heading', depth: 2, children: [{ type: 'text', value: 'Weekly summary' }] },
      {
        type: 'paragraph',
        children: [
          { type: 'text', value: 'Three pickups were ' },
          { type: 'strong', children: [{ type: 'text', value: 'late' }] },
          { type: 'text', value: '. See the ' },
          {
            type: 'link',
            url: '/reports/late-pickups',
            children: [{ type: 'text', value: 'report' }],
          },
          { type: 'text', value: '.' },
        ],
      },
      {
        type: 'list',
        ordered: false,
        children: [
          {
            type: 'listItem',
            children: [{ type: 'paragraph', children: [{ type: 'text', value: 'Harbor Line' }] }],
          },
          {
            type: 'listItem',
            children: [
              { type: 'paragraph', children: [{ type: 'text', value: 'Coastal Express' }] },
            ],
          },
        ],
      },
    ],
  };
}
