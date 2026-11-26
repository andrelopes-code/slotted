import { Component } from '@angular/core';
import { SlScrollArea } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';
import { SlHeading, SlHeadingLevel, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-table-of-contents-source',
  imports: [SlHeading, SlHeadingLevel, SlScrollArea, SlStack, SlTableOfContents, SlText],
  template: `
    <div slStack [gap]="4">
      <nav
        slTableOfContents
        exclude="[data-toc-ignore]"
        label="In this agreement"
        [levels]="[2, 3]"
        [source]="article"
      ></nav>
      <div slScrollArea maxBlockSize="10rem">
        <div #article>
          <div slStack slHeadingLevel [gap]="5">
            <div slStack [gap]="1">
              <h2 slHeading>Pickup windows</h2>
              <p slText size="sm" tone="muted">
                Carriers collect between 08:00 and 18:00 on business days.
              </p>
            </div>
            <div slStack [gap]="1">
              <h3 slHeading>Missed pickups</h3>
              <p slText size="sm" tone="muted">
                A missed pickup is rescheduled within one business day.
              </p>
            </div>
            <div slStack [gap]="1">
              <h2 slHeading>Liability</h2>
              <p slText size="sm" tone="muted">
                The carrier is liable from pickup until the consignee signs.
              </p>
            </div>
            <div slStack [gap]="1">
              <h3 slHeading>Damaged shipments</h3>
              <p slText size="sm" tone="muted">
                Damage is reported on the delivery note within 48 hours.
              </p>
            </div>
            <div slStack [gap]="1">
              <h2 slHeading data-toc-ignore>Related agreements</h2>
              <p slText size="sm" tone="muted">
                This heading is left out of the list by the exclude selector.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class TableOfContentsSource {}
