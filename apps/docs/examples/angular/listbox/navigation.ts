import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxMeta,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-navigation',
  imports: [
    SlInline,
    SlListbox,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxMeta,
    SlListboxOption,
    SlStack,
    SlText,
  ],
  template: `
    <div slInline [gap]="4" align="start">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">loop, selectOnFocus</span>
        <div
          slListbox
          aria-label="Air hub"
          loop
          selectOnFocus
          disallowEmptySelection
          defaultValue="MEM"
        >
          @for (airport of airports; track airport.iata) {
            <div slListboxOption [value]="airport.iata" [textValue]="airport.city">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ airport.city }}</span>
              <span slListboxMeta>{{ airport.iata }}</span>
            </div>
          }
        </div>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">navigateDisabled</span>
        <div slListbox aria-label="Air hub, one closed" navigateDisabled [typeahead]="false">
          @for (airport of airports; track airport.iata) {
            <div slListboxOption [value]="airport.iata" [disabled]="airport.iata === 'SDF'">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ airport.city }}</span>
              <span slListboxMeta>{{ airport.iata }}</span>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ListboxNavigation {
  protected readonly airports = [
    { iata: 'ORD', city: 'Chicago' },
    { iata: 'MEM', city: 'Memphis' },
    { iata: 'SDF', city: 'Louisville' },
    { iata: 'RNO', city: 'Reno' },
  ];
}
