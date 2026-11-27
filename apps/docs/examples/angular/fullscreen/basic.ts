import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlFullscreen, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlHeading } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-basic',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlFullscreen,
    SlFullscreenTrigger,
    SlHeading,
    SlInline,
  ],
  template: `
    <div slFullscreen>
      <div slCard>
        <div slCardHeader>
          <div slInline align="center" justify="between">
            <h2 slHeading size="md">Revenue by region</h2>
            <button slFullscreenTrigger></button>
          </div>
        </div>
        <div slCardBody>
          <div slDescriptionList>
            @for (region of regions; track region.term) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ region.term }}</dt>
                <dd slDescriptionListDescription>{{ region.value }}</dd>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenBasicExample {
  protected readonly regions = [
    { term: 'Northern Europe', value: '€2.41M' },
    { term: 'DACH', value: '€1.76M' },
    { term: 'Iberia', value: '€1.18M' },
    { term: 'Nordics', value: '€0.94M' },
  ];
}
