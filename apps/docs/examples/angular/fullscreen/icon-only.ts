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
  selector: 'app-fullscreen-icon-only',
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
            <h2 slHeading size="md">Dock schedule</h2>
            <button slFullscreenTrigger iconOnly variant="outline"></button>
          </div>
        </div>
        <div slCardBody>
          <div slDescriptionList>
            @for (dock of docks; track dock.term) {
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>{{ dock.term }}</dt>
                <dd slDescriptionListDescription>{{ dock.value }}</dd>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenIconOnlyExample {
  protected readonly docks = [
    { term: 'Dock 1', value: 'Inbound, 06:00' },
    { term: 'Dock 2', value: 'Outbound, 08:30' },
    { term: 'Dock 3', value: 'Returns, 11:15' },
  ];
}
