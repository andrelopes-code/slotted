import { Component } from '@angular/core';
import {
  SlSection,
  SlSectionBody,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-section-size',
  imports: [
    SlSection,
    SlSectionBody,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="6">
      <section slSection level="3" size="sm">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Cycle counts</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">size sm: next count on March 3.</p>
        </div>
      </section>
      <section slSection level="3" size="md">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Reorder points</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">size md: 212 products below their point.</p>
        </div>
      </section>
      <section slSection level="3" size="lg">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Carrier scorecards</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">size lg: 94% of pickups on time this quarter.</p>
        </div>
      </section>
    </div>
  `,
})
export class SectionSizeExample {}
