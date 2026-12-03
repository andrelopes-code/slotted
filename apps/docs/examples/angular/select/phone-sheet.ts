import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import {
  provideSelectDefaults,
  SlSelect,
  SlSelectItem,
  type SelectOption,
} from '@slotted/angular/select';

const WAREHOUSES: SelectOption[] = [
  { value: 'atl', label: 'Atlanta, GA' },
  { value: 'chi', label: 'Chicago, IL' },
  { value: 'dal', label: 'Dallas, TX' },
  { value: 'den', label: 'Denver, CO' },
  { value: 'lax', label: 'Los Angeles, CA' },
  { value: 'mia', label: 'Miami, FL' },
  { value: 'nyc', label: 'New York, NY' },
  { value: 'phx', label: 'Phoenix, AZ' },
  { value: 'sea', label: 'Seattle, WA' },
];

@Component({
  selector: 'app-select-phone-sheet',
  imports: [SlField, SlFieldLabel, SlSelect, SlSelectItem],
  providers: [provideSelectDefaults({ presentation: 'auto' })],
  template: `
    <div slField>
      <label slFieldLabel>Ship from</label>
      <sl-select placeholder="Choose a warehouse" value="chi" [items]="warehouses">
        @for (warehouse of warehouses; track warehouse.value) {
          <sl-select-item [value]="warehouse.value">{{ warehouse.label }}</sl-select-item>
        }
      </sl-select>
    </div>
  `,
})
export class SelectPhoneSheet {
  protected readonly warehouses = WAREHOUSES;
}
