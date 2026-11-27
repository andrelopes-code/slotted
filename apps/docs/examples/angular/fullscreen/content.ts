import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import {
  SlFullscreen,
  SlFullscreenContent,
  SlFullscreenTrigger,
} from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-content',
  imports: [
    SlCard,
    SlCardBody,
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlFullscreen,
    SlFullscreenContent,
    SlFullscreenTrigger,
    SlHeading,
    SlInline,
    SlText,
  ],
  template: `
    <div slFullscreen>
      <div slInline align="center" justify="between">
        <h2 slHeading size="md">Q3 revenue by region</h2>
        <button slFullscreenTrigger></button>
      </div>

      <div slFullscreenContent>
        <div slCard>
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

      <p slText size="sm" tone="muted">Source: accounting close.</p>
    </div>
  `,
})
export class FullscreenContentExample {
  protected readonly regions = [
    { term: 'Northern Europe', value: '€2.41M' },
    { term: 'DACH', value: '€1.76M' },
    { term: 'Iberia', value: '€1.18M' },
    { term: 'Nordics', value: '€0.94M' },
  ];
}
