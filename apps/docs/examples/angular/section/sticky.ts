import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlSection,
  SlSectionActions,
  SlSectionBody,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const LINES = [
  'Cordage, 12 mm: 400 m',
  'Shackles, galvanized: 120 units',
  'Pallet wrap, 500 mm: 48 rolls',
  'Strapping, 16 mm: 30 coils',
  'Corner boards: 600 units',
  'Safety gloves, size L: 240 pairs',
  'Barcode labels, 100 mm: 80 rolls',
  'Stretch hoods: 150 units',
  'Dock bumpers: 16 units',
  'Forklift batteries, 48 V: 4 units',
  'Reflective vests: 90 units',
  'Fire extinguishers, 6 kg: 12 units',
] as const;

@Component({
  selector: 'app-section-sticky',
  imports: [
    SlButton,
    SlSection,
    SlSectionActions,
    SlSectionBody,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlStack,
    SlText,
  ],
  template: `
    <section slSection sticky>
      <div slSectionHeader>
        <div slSectionTitle>
          <h1 slSectionHeading>Purchase lines</h1>
        </div>
        <div slSectionActions>
          <button slButton size="sm" variant="outline">Export</button>
        </div>
      </div>
      <div slSectionBody>
        <div slStack [gap]="3">
          @for (line of lines; track line) {
            <p slText>{{ line }}</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class SectionStickyExample {
  readonly lines = LINES;
}
