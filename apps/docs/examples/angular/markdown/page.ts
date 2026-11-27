import { Component } from '@angular/core';
import { parseMarkdown, prepareMarkdown } from '@slotted/core/markdown';
import { SlContainer } from '@slotted/angular/container';
import { SlLink } from '@slotted/angular/link';
import { provideMarkdownDefaults, SlMarkdown } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading } from '@slotted/angular/typography';

const SOURCE = `## Booking the carrier

Confirm the pickup window with the carrier before the order is released.

### Documents

Attach the commercial invoice and the packing list.

## Pickup

The driver scans the pallet label at the dock door.

## Delivery

The carrier sends the proof of delivery within two business days.`;

@Component({
  selector: 'app-markdown-page',
  imports: [SlContainer, SlHeading, SlLink, SlMarkdown, SlStack],
  providers: [provideMarkdownDefaults({ headingAnchors: true })],
  template: `
    <div slContainer size="measure">
      <div slStack [gap]="4">
        <h2 slHeading size="md">Carrier runbook</h2>

        <nav aria-label="On this page">
          <div slStack [gap]="2">
            @for (heading of headings; track heading.id) {
              <a slLink [href]="'#' + heading.id">{{ heading.text }}</a>
            }
          </div>
        </nav>

        <div slMarkdown [headingOffset]="1" idPrefix="runbook-" size="md" [source]="source"></div>
      </div>
    </div>
  `,
})
export class MarkdownPage {
  protected readonly source = SOURCE;
  protected readonly headings = prepareMarkdown(parseMarkdown(SOURCE), {
    idPrefix: 'runbook-',
  }).headings;
}
