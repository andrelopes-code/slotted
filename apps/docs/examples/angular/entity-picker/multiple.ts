import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity } from '@slotted/angular/entity-picker';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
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

const five = ['usr_ana', 'usr_bruno', 'usr_carla', 'usr_daniel', 'usr_fabian'];
const three = ['usr_ana', 'usr_bruno', 'usr_carla'];

@Component({
  selector: 'app-entity-picker-multiple',
  imports: [SlEntityPicker, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField>
        <label slFieldLabel>Reviewers</label>
        <sl-entity-picker
          [entities]="people"
          [defaultValue]="five"
          selectionMode="multiple"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Watchers</label>
        <sl-entity-picker
          [entities]="people"
          [defaultValue]="five"
          overflow="wrap"
          selectionMode="multiple"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Approvers</label>
        <sl-entity-picker
          [entities]="people"
          [defaultValue]="three"
          [max]="3"
          selectionMode="multiple"
          [source]="directory"
        />
      </div>
    </div>
  `,
})
export class EntityPickerMultipleExample {
  protected readonly directory = directory;
  protected readonly five = five;
  protected readonly three = three;
  protected readonly people = people;
}
