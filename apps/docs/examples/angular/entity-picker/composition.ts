import { Component } from '@angular/core';
import {
  localEntitySource,
  provideEntityPickerDefaults,
  SlEntityPicker,
  SlEntityPickerChip,
  SlEntityPickerOption,
  SlEntityPickerOptionDescription,
  SlEntityPickerOptionLabel,
} from '@slotted/angular/entity-picker';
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

const teams: Record<string, string> = {
  usr_ana: 'Platform',
  usr_bruno: 'Treasury',
  usr_carla: 'Key accounts',
  usr_daniel: 'Warehouse',
  usr_fabian: 'Service desk',
  usr_grace: 'Transport',
  usr_marta: 'Accounts payable',
  usr_otis: 'Sourcing',
};

const reviewers = ['usr_ana', 'usr_bruno'];

@Component({
  selector: 'app-entity-picker-composition',
  imports: [
    SlEntityPicker,
    SlEntityPickerChip,
    SlEntityPickerOption,
    SlEntityPickerOptionDescription,
    SlEntityPickerOptionLabel,
    SlField,
    SlFieldLabel,
  ],
  providers: [provideEntityPickerDefaults({ openOn: 'focus', size: 'sm', variant: 'subtle' })],
  template: `
    <div slField>
      <label slFieldLabel>Reviewers</label>
      <sl-entity-picker
        [entities]="people"
        [defaultValue]="reviewers"
        selectionMode="multiple"
        [source]="directory"
      >
        <ng-template slEntityPickerOption let-person>
          <span slEntityPickerOptionLabel>{{ person.label }}</span>
          <span slEntityPickerOptionDescription
            >{{ person.description }} · {{ teams[person.id] }}</span
          >
        </ng-template>
        <ng-template slEntityPickerChip let-person
          >{{ person.label }} · {{ teams[person.id] }}</ng-template
        >
      </sl-entity-picker>
    </div>
  `,
})
export class EntityPickerCompositionExample {
  protected readonly directory = directory;
  protected readonly reviewers = reviewers;
  protected readonly teams = teams;
  protected readonly people = people;
}
