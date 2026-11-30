import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity } from '@slotted/angular/entity-picker';
import { SlField, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';

const people: Entity[] = [
  { id: 'usr_ana', label: 'Ana Souza', description: 'ana.souza@northwind.io', meta: 'Admin' },
  { id: 'usr_bruno', label: 'Bruno Lima', description: 'bruno.lima@northwind.io', meta: 'Finance' },
  { id: 'usr_carla', label: 'Carla Dias', description: 'carla.dias@northwind.io', meta: 'Sales' },
  {
    id: 'usr_daniel',
    label: 'Daniel Okafor',
    description: 'daniel.okafor@northwind.io',
    meta: 'Operations',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Daniel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_fabian',
    label: 'Fabian Nolan',
    description: 'fabian.nolan@northwind.io',
    meta: 'Support',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Fabian%20Nolan&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_grace',
    label: 'Grace Park',
    description: 'grace.park@northwind.io',
    meta: 'Logistics',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Grace%20Park&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_marta',
    label: 'Marta Silva',
    description: 'marta.silva@northwind.io',
    meta: 'Finance',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Marta%20Silva&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_otis',
    label: 'Otis Reed',
    description: 'otis.reed@northwind.io',
    meta: 'Procurement',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Otis%20Reed&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
];

const directory = localEntitySource(people);

const two = ['usr_ana', 'usr_bruno'];
const three = ['usr_ana', 'usr_bruno', 'usr_carla'];

@Component({
  selector: 'app-entity-picker-states',
  imports: [SlEntityPicker, SlField, SlFieldError, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Disabled</label>
        <sl-entity-picker
          disabled
          [entities]="people"
          [defaultValue]="three"
          selectionMode="multiple"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Read-only</label>
        <sl-entity-picker
          readOnly
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          [source]="directory"
        />
      </div>

      <div slField invalid>
        <label slFieldLabel>Owner</label>
        <sl-entity-picker [source]="directory" />
        <span slFieldError>Choose an owner before saving.</span>
      </div>

      <div slField>
        <label slFieldLabel>Required</label>
        <sl-entity-picker required [source]="directory" />
      </div>
    </div>
  `,
})
export class EntityPickerStatesExample {
  protected readonly directory = directory;
  protected readonly three = three;
  protected readonly two = two;
  protected readonly people = people;
}
