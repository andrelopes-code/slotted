import { Component, signal } from '@angular/core';
import { SlLink } from '@slotted/angular/link';
import { SlMarkdown, SlMarkdownChildren, SlMarkdownNode } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlText } from '@slotted/angular/typography';
import type { MarkdownNode } from '@slotted/core/markdown';

@Component({
  selector: 'app-markdown-renderers',
  imports: [
    SlLink,
    SlMarkdown,
    SlMarkdownChildren,
    SlMarkdownNode,
    SlStack,
    SlTag,
    SlTagBody,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div slMarkdown size="md" [tree]="tree">
        <ng-template slMarkdownNode="mention" let-element>
          <span slTag inline size="sm"
            ><span slTagBody>&#64;{{ element.node?.value }}</span></span
          >
        </ng-template>
        <ng-template slMarkdownNode="link" let-element>
          <a slLink [href]="element.href" (click)="navigate($event, element.href)"
            ><ng-container [slMarkdownChildren]="element"
          /></a>
        </ng-template>
      </div>
      <p slText size="sm" tone="muted">Current route: {{ route() }}</p>
    </div>
  `,
})
export class MarkdownRenderersExample {
  protected readonly route = signal('/');
  protected readonly tree: MarkdownNode = {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [
          { type: 'mention', value: 'dana.ortiz' },
          { type: 'text', value: ' approved the carrier change and ' },
          { type: 'mention', value: 'luis.mendes' },
          { type: 'text', value: ' confirms the pickup. The details are in the ' },
          {
            type: 'link',
            url: '/orders/48213',
            children: [{ type: 'text', value: 'order record' }],
          },
          { type: 'text', value: '.' },
        ],
      },
    ],
  };

  protected navigate(event: Event, href: string | undefined): void {
    event.preventDefault();
    this.route.set(href ?? '/');
  }
}
