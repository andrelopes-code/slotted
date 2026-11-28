import { Component, signal } from '@angular/core';
import { localEntitySource, rememberRecent, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity, EntityPickerValueRequest } from '@slotted/angular/entity-picker';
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

const pinned = people.slice(0, 2);
const seen = people.slice(3, 5);

@Component({
  selector: 'app-entity-picker-sections',
  imports: [SlEntityPicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Assignee</label>
      <sl-entity-picker
        [favorites]="pinned"
        [recent]="recent()"
        [source]="directory"
        (valueChangeRequest)="remember($event)"
      />
    </div>
  `,
})
export class EntityPickerSectionsExample {
  protected readonly directory = directory;
  protected readonly pinned = pinned;
  protected readonly recent = signal<readonly Entity[]>(seen);

  protected remember(request: EntityPickerValueRequest) {
    const entity = request.entities[0];

    if (entity) this.recent.update((list) => rememberRecent(list, entity));
  }
}
