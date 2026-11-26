import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-selection',
  imports: [
    SlInline,
    SlListbox,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxOption,
    SlStack,
    SlText,
  ],
  template: `
    <div slInline [gap]="4" align="start">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">none</span>
        <div slListbox aria-label="Carriers, no selection" selectionMode="none">
          @for (carrier of carriers; track carrier) {
            <div slListboxOption [value]="carrier">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ carrier }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">single</span>
        <div slListbox aria-label="Carriers, one choice" defaultValue="FedEx Express">
          @for (carrier of carriers; track carrier) {
            <div slListboxOption [value]="carrier">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ carrier }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">multiple</span>
        <div
          slListbox
          aria-label="Carriers, several choices"
          selectionMode="multiple"
          [defaultValue]="['UPS Ground', 'DHL Parcel']"
        >
          @for (carrier of carriers; track carrier) {
            <div slListboxOption [value]="carrier">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ carrier }}</span>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ListboxSelection {
  protected readonly carriers = ['UPS Ground', 'FedEx Express', 'DHL Parcel', 'USPS Priority'];
}
