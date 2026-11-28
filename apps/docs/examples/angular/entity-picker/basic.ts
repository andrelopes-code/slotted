import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity } from '@slotted/angular/entity-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';

const people: Entity[] = [
  { id: 'usr_ana', label: 'Ana Souza', description: 'ana.souza@northwind.io', meta: 'Admin' },
  { id: 'usr_bruno', label: 'Bruno Lima', description: 'bruno.lima@northwind.io', meta: 'Finance' },
  { id: 'usr_carla', label: 'Carla Dias', description: 'carla.dias@northwind.io', meta: 'Sales' },
  {
    id: 'usr_daniel',
    label: 'Daniel Okafor',
    description: 'daniel.okafor@northwind.io',
    meta: 'Operations',
  },
  {
    id: 'usr_fabian',
    label: 'Fabian Nolan',
    description: 'fabian.nolan@northwind.io',
    meta: 'Support',
  },
  {
    id: 'usr_grace',
    label: 'Grace Park',
    description: 'grace.park@northwind.io',
    meta: 'Logistics',
  },
  {
    id: 'usr_marta',
    label: 'Marta Silva',
    description: 'marta.silva@northwind.io',
    meta: 'Finance',
  },
  {
    id: 'usr_otis',
    label: 'Otis Reed',
    description: 'otis.reed@northwind.io',
    meta: 'Procurement',
  },
];

const directory = localEntitySource(people);

@Component({
  selector: 'app-entity-picker-basic',
  imports: [SlEntityPicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Account owner</label>
      <sl-entity-picker [source]="directory" />
    </div>
  `,
})
export class EntityPickerBasicExample {
  protected readonly directory = directory;
}
