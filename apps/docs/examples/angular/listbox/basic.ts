import { Component } from '@angular/core';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxMeta,
  SlListboxOption,
} from '@slotted/angular/listbox';

@Component({
  selector: 'app-listbox-basic',
  imports: [SlListbox, SlListboxIndicator, SlListboxLabel, SlListboxMeta, SlListboxOption],
  template: `
    <div slListbox aria-label="Warehouse" defaultValue="memphis">
      @for (warehouse of warehouses; track warehouse.id) {
        <div slListboxOption [value]="warehouse.id">
          <span slListboxIndicator></span>
          <span slListboxLabel>{{ warehouse.name }}</span>
          <span slListboxMeta>{{ warehouse.open }}</span>
        </div>
      }
    </div>
  `,
})
export class ListboxBasic {
  protected readonly warehouses = [
    { id: 'reno', name: 'Reno', open: 214 },
    { id: 'memphis', name: 'Memphis', open: 387 },
    { id: 'columbus', name: 'Columbus', open: 149 },
    { id: 'savannah', name: 'Savannah', open: 92 },
    { id: 'tacoma', name: 'Tacoma', open: 61 },
  ];
}
