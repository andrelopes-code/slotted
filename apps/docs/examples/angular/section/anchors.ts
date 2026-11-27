import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlLink } from '@slotted/angular/link';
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
  selector: 'app-section-anchors',
  imports: [
    SlInline,
    SlLink,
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
      <div slInline [gap]="4">
        <a slLink href="#receiving">Receiving</a>
        <a slLink href="#put-away">Put-away</a>
      </div>
      <section slSection id="receiving" level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Receiving</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">Inbound trucks are checked against the advance ship notice.</p>
        </div>
      </section>
      <section slSection id="put-away" level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Put-away</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">Pallets move to the bin the system assigns.</p>
        </div>
      </section>
    </div>
  `,
})
export class SectionAnchorsExample {}
