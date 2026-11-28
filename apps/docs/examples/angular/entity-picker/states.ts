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
