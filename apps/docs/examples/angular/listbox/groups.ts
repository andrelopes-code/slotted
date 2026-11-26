import { Component } from '@angular/core';
import {
  SlListbox,
  SlListboxGroup,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';

@Component({
  selector: 'app-listbox-groups',
  imports: [SlListbox, SlListboxGroup, SlListboxIndicator, SlListboxLabel, SlListboxOption],
  template: `
    <div slListbox aria-label="Shipping service" defaultValue="ground">
      <div slListboxGroup label="Parcel">
        <div slListboxOption value="ground">
          <span slListboxIndicator></span>
          <span slListboxLabel>Ground</span>
        </div>
        <div slListboxOption value="two-day">
          <span slListboxIndicator></span>
          <span slListboxLabel>Two-day</span>
        </div>
        <div slListboxOption value="overnight">
          <span slListboxIndicator></span>
          <span slListboxLabel>Overnight</span>
        </div>
      </div>
      <div slListboxGroup label="Freight" [columns]="2">
        <div slListboxOption value="ltl">
          <span slListboxIndicator></span>
          <span slListboxLabel>LTL</span>
        </div>
        <div slListboxOption value="full-truckload">
          <span slListboxIndicator></span>
          <span slListboxLabel>Full truckload</span>
        </div>
        <div slListboxOption value="intermodal">
          <span slListboxIndicator></span>
          <span slListboxLabel>Intermodal</span>
        </div>
        <div slListboxOption value="air-freight">
          <span slListboxIndicator></span>
          <span slListboxLabel>Air freight</span>
        </div>
      </div>
    </div>
  `,
})
export class ListboxGroups {}
