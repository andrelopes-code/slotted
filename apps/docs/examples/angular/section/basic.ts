import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlSection,
  SlSectionActions,
  SlSectionBody,
  SlSectionDescription,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-section-basic',
  imports: [
    SlButton,
    SlSection,
    SlSectionActions,
    SlSectionBody,
    SlSectionDescription,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlText,
  ],
  template: `
    <section slSection>
      <div slSectionHeader>
        <div slSectionTitle>
          <h1 slSectionHeading>Shipping</h1>
          <p slSectionDescription>Carrier and delivery window for PO-4821.</p>
        </div>
        <div slSectionActions>
          <button slButton size="sm" variant="outline">Edit</button>
        </div>
      </div>
      <div slSectionBody>
        <p slText>
          Northwind Freight picks up on Tuesday and delivers to the Reno warehouse by Friday.
        </p>
      </div>
    </section>
  `,
})
export class SectionBasicExample {}
