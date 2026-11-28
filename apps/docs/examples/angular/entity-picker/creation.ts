import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity } from '@slotted/angular/entity-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';

const accounts = localEntitySource([
  { id: 'acc_northwind', label: 'Northwind Traders', description: 'ACC-00412 · Lisbon' },
  { id: 'acc_contoso', label: 'Contoso Logistics', description: 'ACC-01877 · Porto' },
  { id: 'acc_fabrikam', label: 'Fabrikam Freight', description: 'ACC-02203 · Madrid' },
]);

function createAccount(name: string): Entity {
  return {
    id: `acc_${name.toLowerCase().replace(/\s+/g, '_')}`,
    label: name,
    description: 'New account',
  };
}

@Component({
  selector: 'app-entity-picker-creation',
  imports: [SlEntityPicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Account</label>
      <sl-entity-picker [createEntity]="createAccount" [source]="accounts" />
    </div>
  `,
})
export class EntityPickerCreationExample {
  protected readonly accounts = accounts;
  protected readonly createAccount = createAccount;
}
