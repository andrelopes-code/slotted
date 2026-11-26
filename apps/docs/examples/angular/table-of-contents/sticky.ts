import { Component } from '@angular/core';
import { nestOutline } from '@slotted/core/outline';
import { SlInline } from '@slotted/angular/inline';
import { SlScrollArea } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-table-of-contents-sticky',
  imports: [SlHeading, SlInline, SlScrollArea, SlStack, SlTableOfContents, SlText],
  template: `
    <div slScrollArea maxBlockSize="12rem">
      <div slInline align="start" [gap]="6">
        <nav slTableOfContents [items]="items" label="Procedures" sticky></nav>
        <div slStack [gap]="8">
          @for (section of sections; track section.id) {
            <div slStack [gap]="1">
              <h2 slHeading [id]="section.id">{{ section.label }}</h2>
              <p slText size="sm" tone="muted">{{ section.body }}</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class TableOfContentsSticky {
  protected readonly sections = [
    { id: 'pin-receiving', label: 'Receiving', level: 2, body: 'Dock doors open at 06:00.' },
    { id: 'pin-putaway', label: 'Putaway', level: 2, body: 'Pallets are scanned before putaway.' },
    { id: 'pin-picking', label: 'Picking', level: 2, body: 'Pick paths follow the zone sequence.' },
    { id: 'pin-packing', label: 'Packing', level: 2, body: 'Each parcel is weighed at the bench.' },
    { id: 'pin-loading', label: 'Loading', level: 2, body: 'Carriers load in booking order.' },
    { id: 'pin-counts', label: 'Cycle counts', level: 2, body: 'Counts run on the quiet shift.' },
  ] as const;

  protected readonly items = nestOutline(this.sections);
}
