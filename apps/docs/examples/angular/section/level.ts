import { Component } from '@angular/core';
import {
  SlSection,
  SlSectionBody,
  SlSectionDescription,
  SlSectionHeader,
  SlSectionHeading,
  SlSectionTitle,
} from '@slotted/angular/section';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-section-level',
  imports: [
    SlSection,
    SlSectionBody,
    SlSectionDescription,
    SlSectionHeader,
    SlSectionHeading,
    SlSectionTitle,
    SlStack,
    SlText,
  ],
  template: `
    <section slSection>
      <div slSectionHeader>
        <div slSectionTitle>
          <h1 slSectionHeading>Fleet</h1>
        </div>
      </div>
      <div slSectionBody>
        <div slStack [gap]="6">
          <section slSection>
            <div slSectionHeader>
              <div slSectionTitle>
                <h2 slSectionHeading>Heavy vehicles</h2>
              </div>
            </div>
            <div slSectionBody>
              <section slSection>
                <div slSectionHeader>
                  <div slSectionTitle>
                    <h3 slSectionHeading>Tractor units</h3>
                  </div>
                </div>
                <div slSectionBody>
                  <p slText size="sm">Fourteen units, nine of them on long-haul routes.</p>
                </div>
              </section>
            </div>
          </section>
          <section slSection level="4">
            <div slSectionHeader>
              <div slSectionTitle>
                <h4 slSectionHeading>Depot notes</h4>
                <p slSectionDescription>This heading states level 4.</p>
              </div>
            </div>
            <div slSectionBody>
              <p slText size="sm">Fuel is delivered to the Columbus depot on Mondays.</p>
            </div>
          </section>
        </div>
      </div>
    </section>
  `,
})
export class SectionLevelExample {}
