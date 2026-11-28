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

const two = ['usr_ana', 'usr_bruno'];

@Component({
  selector: 'app-entity-picker-appearance',
  imports: [SlEntityPicker, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Small</label>
        <sl-entity-picker
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          size="sm"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Medium</label>
        <sl-entity-picker
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          size="md"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Large</label>
        <sl-entity-picker
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          size="lg"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Subtle</label>
        <sl-entity-picker
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          variant="subtle"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Plain</label>
        <sl-entity-picker
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          variant="plain"
          [source]="directory"
        />
      </div>

      <div slField>
        <label slFieldLabel>Without faces</label>
        <sl-entity-picker
          selectionMode="multiple"
          [entities]="people"
          [defaultValue]="two"
          media="none"
          [source]="directory"
        />
      </div>
    </div>
  `,
})
export class EntityPickerAppearanceExample {
  protected readonly directory = directory;
  protected readonly two = two;
  protected readonly people = people;
}
