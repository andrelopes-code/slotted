import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity } from '@slotted/angular/entity-picker';

const records: Entity[] = [
  {
    id: 'acc_northwind',
    label: 'Northwind Traders',
    description: 'ACC-00412 · Lisbon',
    scope: 'accounts',
  },
  {
    id: 'acc_contoso',
    label: 'Contoso Logistics',
    description: 'ACC-01877 · Porto',
    scope: 'accounts',
  },
  { id: 'ctc_ana', label: 'Ana Souza', description: 'ana.souza@northwind.io', scope: 'contacts' },
  {
    id: 'ctc_bruno',
    label: 'Bruno Lima',
    description: 'bruno.lima@northwind.io',
    scope: 'contacts',
  },
  { id: 'deal_renewal', label: 'Q4 renewal', description: 'DEAL-2291 · $48,000', scope: 'deals' },
  {
    id: 'deal_pallets',
    label: 'Pallet supply contract',
    description: 'DEAL-2305 · $112,500',
    scope: 'deals',
  },
];

const scopes = [
  { id: 'accounts', label: 'Accounts' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'deals', label: 'Deals' },
];

const crm = localEntitySource(records);

@Component({
  selector: 'app-entity-picker-scopes',
  imports: [SlEntityPicker],
  template: `
    <sl-entity-picker
      aria-label="Related record"
      scope="accounts"
      [scopes]="scopes"
      [source]="crm"
    />
  `,
})
export class EntityPickerScopesExample {
  protected readonly crm = crm;
  protected readonly scopes = scopes;
}
