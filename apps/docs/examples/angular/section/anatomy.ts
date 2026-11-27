import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlButton } from '@slotted/angular/button';
import {
  SlSection,
  SlSectionActions,
  SlSectionBody,
  SlSectionDescription,
  SlSectionEyebrow,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTags,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-section-anatomy',
  imports: [
    SlBadge,
    SlButton,
    SlSection,
    SlSectionActions,
    SlSectionBody,
    SlSectionDescription,
    SlSectionEyebrow,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTags,
    SlSectionTitle,
    SlStack,
    SlText,
  ],
  template: `
    <section slSection divider id="order-items">
      <div slSectionHeader>
        <div slSectionTitle>
          <span slSectionEyebrow>36 lines</span>
          <h1 slSectionHeading>Order items</h1>
          <div slSectionTags>
            <span slBadge size="sm" tone="warning">Pending</span>
          </div>
          <p slSectionDescription>Quantities follow the accepted quote.</p>
        </div>
        <div slSectionActions>
          <button slButton size="sm" variant="outline">Export</button>
        </div>
      </div>
      <div slSectionBody>
        <div slStack [gap]="2">
          <p slText>Cordage, 12 mm: 400 m</p>
          <p slText>Shackles, galvanized: 120 units</p>
          <p slText>Pallet wrap, 500 mm: 48 rolls</p>
        </div>
      </div>
    </section>
  `,
})
export class SectionAnatomyExample {}
