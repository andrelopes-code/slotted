import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity } from '@slotted/angular/entity-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';

const logo = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' fill='#1f4e5f'/><path d='M10 30V10l20 20V10' fill='none' stroke='#ffffff' stroke-width='4'/></svg>",
)}`;

const records: Entity[] = [
  {
    id: 'usr_ana',
    label: 'Ana Souza',
    description: 'ana.souza@northwind.io',
    meta: 'Admin',
    group: 'People',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Ana%20Souza&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_ana2',
    label: 'Ana Souza',
    description: 'a.souza@partner.example',
    meta: 'Guest',
    group: 'People',
  },
  {
    id: 'usr_elisa',
    label: 'Elisa Prado',
    description: 'On leave until 14 October',
    disabled: true,
    group: 'People',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Elisa%20Prado&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'team_finance',
    label: 'Finance',
    description: '#finance · 9 members',
    meta: 'Team',
    group: 'Teams',
    avatar: { shape: 'square' },
  },
  {
    id: 'team_ops',
    label: 'Operations',
    description: '#operations · 14 members',
    meta: 'Team',
    group: 'Teams',
    avatar: { shape: 'square' },
  },
  {
    id: 'acc_northwind',
    label: 'Northwind Traders',
    description: 'ACC-00412 · Lisbon',
    meta: 'Customer',
    group: 'Accounts',
    avatar: { src: logo, shape: 'square', surface: 'plate' },
  },
  {
    id: 'acc_contoso',
    label: 'Contoso Logistics',
    description: 'ACC-01877 · Porto',
    meta: 'Customer',
    group: 'Accounts',
    avatar: null,
  },
];

const directory = localEntitySource(records);

@Component({
  selector: 'app-entity-picker-results',
  imports: [SlEntityPicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Assign to</label>
      <sl-entity-picker [source]="directory" />
    </div>
  `,
})
export class EntityPickerResultsExample {
  protected readonly directory = directory;
}
