import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-markdown-links',
  imports: [SlMarkdown, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <p slText size="sm" tone="muted">Default</p>
      <div slMarkdown size="md" [source]="source"></div>

      <p slText size="sm" tone="muted">external same-tab</p>
      <div slMarkdown external="same-tab" size="md" [source]="source"></div>

      <p slText size="sm" tone="muted">isExternal</p>
      <div slMarkdown size="md" [source]="source" [isExternal]="isExternal"></div>
    </div>
  `,
})
export class MarkdownLinks {
  protected readonly source = `Track the shipment on the [carrier portal](https://portal.harborline.example/tracking), or read the [return policy](https://northwind.example/returns) and the [dock schedule](/docks/schedule).`;

  protected readonly isExternal = (href: string): boolean =>
    /^https?:\/\//.test(href) && !href.startsWith('https://northwind.example');
}
