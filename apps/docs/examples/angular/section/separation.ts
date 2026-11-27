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
  selector: 'app-section-separation',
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
      <section slSection level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Receiving</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">Space only: 18 inbound trucks today.</p>
        </div>
      </section>
      <section slSection divider level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Put-away</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">A divider under the header: 640 pallets waiting.</p>
        </div>
      </section>
      <section slSection ground="surface" level="3">
        <div slSectionHeader>
          <div slSectionTitle>
            <h3 slSectionHeading>Picking</h3>
          </div>
        </div>
        <div slSectionBody>
          <p slText size="sm">A surface: 2,310 lines released to the floor.</p>
        </div>
      </section>
    </div>
  `,
})
export class SectionSeparationExample {}
