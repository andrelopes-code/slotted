import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-markdown-sizes',
  imports: [SlMarkdown, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <p slText size="sm" tone="muted">size md</p>
      <div slMarkdown size="md" [source]="source"></div>

      <p slText size="sm" tone="muted">size lg, the default</p>
      <div slMarkdown size="lg" [source]="source"></div>

      <p slText size="sm" tone="muted">size xl</p>
      <div slMarkdown size="xl" [source]="source"></div>

      <p slText size="sm" tone="muted">flow tight</p>
      <div slMarkdown flow="tight" size="md" [source]="source"></div>

      <p slText size="sm" tone="muted">flow normal, the default</p>
      <div slMarkdown flow="normal" size="md" [source]="source"></div>

      <p slText size="sm" tone="muted">flow loose</p>
      <div slMarkdown flow="loose" size="md" [source]="source"></div>
    </div>
  `,
})
export class MarkdownSizes {
  protected readonly source = `### Cycle counts

Count each aisle twice.

Compare both totals with the system.`;
}
