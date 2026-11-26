import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import {
  SlListbox,
  SlListboxEmpty,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-states',
  imports: [
    SlInline,
    SlListbox,
    SlListboxEmpty,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxOption,
    SlStack,
    SlText,
  ],
  template: `
    <div slInline [gap]="4" align="start">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">disabled</span>
        <div slListbox aria-label="Carrier, disabled" disabled defaultValue="UPS Ground">
          @for (carrier of carriers; track carrier) {
            <div slListboxOption [value]="carrier">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ carrier }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">readOnly</span>
        <div slListbox aria-label="Carrier, read only" readOnly defaultValue="FedEx Express">
          @for (carrier of carriers; track carrier) {
            <div slListboxOption [value]="carrier">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ carrier }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">required, invalid</span>
        <div slListbox aria-label="Carrier, required" required invalid>
          @for (carrier of carriers; track carrier) {
            <div slListboxOption [value]="carrier">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ carrier }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">empty</span>
        <div slListbox aria-label="Carrier, no match">
          <div slListboxEmpty>No carrier matches that name.</div>
        </div>
      </div>
    </div>
  `,
})
export class ListboxStates {
  protected readonly carriers = ['UPS Ground', 'FedEx Express', 'DHL Parcel'];
}
