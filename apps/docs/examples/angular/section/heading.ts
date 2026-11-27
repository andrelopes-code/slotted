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
  selector: 'app-section-heading',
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
      <section slSection heading="label" level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Delivery schedule</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">heading label: small capitals, for a screen made of sections.</p>
        </div>
      </section>
      <section slSection heading="title" level="3" size="lg">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Delivery schedule</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">heading title: mixed case, for a section that opens with text.</p>
        </div>
      </section>
    </div>
  `,
})
export class SectionHeadingExample {}
