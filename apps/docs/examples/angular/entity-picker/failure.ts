import { Component } from '@angular/core';
import { SlEntityPicker } from '@slotted/angular/entity-picker';
import type { EntitySource } from '@slotted/angular/entity-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';

const offline: EntitySource = {
  search: () => Promise.reject(new Error('The directory is unavailable')),
};

@Component({
  selector: 'app-entity-picker-failure',
  imports: [SlEntityPicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Owner</label>
      <sl-entity-picker [source]="offline" />
    </div>
  `,
})
export class EntityPickerFailureExample {
  protected readonly offline = offline;
}
