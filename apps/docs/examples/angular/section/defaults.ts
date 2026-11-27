import { Component } from '@angular/core';
import {
  provideSectionDefaults,
  SlSection,
  SlSectionBody,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-section-defaults',
  imports: [
    SlSection,
    SlSectionBody,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlStack,
    SlText,
  ],
  providers: [provideSectionDefaults({ divider: true, size: 'sm' })],
  template: `
    <div slStack [gap]="6">
      <section slSection level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Billing address</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">Northwind Traders, 402 Maple Street, Seattle.</p>
        </div>
      </section>
      <section slSection level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Payment terms</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">Net 30 from the invoice date.</p>
        </div>
      </section>
      <section slSection [divider]="false" level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Notes</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">This section states divider false and keeps it.</p>
        </div>
      </section>
    </div>
  `,
})
export class SectionDefaultsExample {}
