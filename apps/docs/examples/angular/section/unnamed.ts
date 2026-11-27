import { Component } from '@angular/core';
import { SlSection, SlSectionBody } from '@slotted/angular/section';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-section-unnamed',
  imports: [SlSection, SlSectionBody, SlText],
  template: `
    <section slSection>
      <div slSectionBody>
        <p slText>
          A section with no heading is a plain section element: it has no accessible name and is not
          listed among the page landmarks.
        </p>
      </div>
    </section>
  `,
})
export class SectionUnnamedExample {}
