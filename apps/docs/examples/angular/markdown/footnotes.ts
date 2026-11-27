import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import type { MarkdownNode } from '@slotted/core/markdown';

@Component({
  selector: 'app-markdown-footnotes',
  imports: [SlMarkdown],
  template: `<div slMarkdown size="md" [tree]="tree"></div>`,
})
export class MarkdownFootnotes {
  protected readonly tree: MarkdownNode = {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [
          { type: 'text', value: 'On-time pickups reached 96%' },
          { type: 'footnoteReference', identifier: 'window' },
          { type: 'text', value: ' after the dock windows were shortened' },
          { type: 'footnoteReference', identifier: 'docks' },
          { type: 'text', value: ', and late fees fell with them' },
          { type: 'footnoteReference', identifier: 'window' },
          { type: 'text', value: '.' },
        ],
      },
      {
        type: 'footnoteDefinition',
        identifier: 'window',
        children: [
          {
            type: 'paragraph',
            children: [{ type: 'text', value: 'A pickup counts as on time within 15 minutes.' }],
          },
        ],
      },
      {
        type: 'footnoteDefinition',
        identifier: 'docks',
        children: [
          {
            type: 'paragraph',
            children: [{ type: 'text', value: 'Windows went from 60 to 30 minutes.' }],
          },
        ],
      },
      {
        type: 'footnoteDefinition',
        identifier: 'unused',
        children: [
          { type: 'paragraph', children: [{ type: 'text', value: 'No text points here.' }] },
        ],
      },
    ],
  };
}
