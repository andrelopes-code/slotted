import { Component } from '@angular/core';
import { localEntitySource, SlEntityPicker } from '@slotted/angular/entity-picker';
import type { Entity, EntitySource } from '@slotted/angular/entity-picker';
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
  { id: 'usr_hugo', label: 'Hugo Matos', description: 'hugo.matos@northwind.io', meta: 'Sales' },
  { id: 'usr_iara', label: 'Iara Costa', description: 'iara.costa@northwind.io', meta: 'Design' },
  {
    id: 'usr_kenji',
    label: 'Kenji Mori',
    description: 'kenji.mori@northwind.io',
    meta: 'Operations',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Kenji%20Mori&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_nadia',
    label: 'Nadia Haddad',
    description: 'nadia.haddad@northwind.io',
    meta: 'Finance',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Nadia%20Haddad&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_paula',
    label: 'Paula Antunes',
    description: 'paula.antunes@northwind.io',
    meta: 'Support',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Paula%20Antunes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
  {
    id: 'usr_ravi',
    label: 'Ravi Menon',
    description: 'ravi.menon@northwind.io',
    meta: 'Logistics',
    avatar: {
      src: 'https://api.dicebear.com/11.x/lorelei/svg?seed=Ravi%20Menon&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf',
    },
  },
];

const everyone = localEntitySource(people);

const PAGE_SIZE = 5;

const directory: EntitySource = {
  search: async (request, { signal }) => {
    await pause(400, signal);

    const { items } = await everyone.search(request, { signal });
    const start = request.page * PAGE_SIZE;

    return {
      items: items.slice(start, start + PAGE_SIZE),
      total: items.length,
      hasMore: start + PAGE_SIZE < items.length,
    };
  },
};

@Component({
  selector: 'app-entity-picker-waiting',
  imports: [SlEntityPicker, SlField, SlFieldLabel],
  template: `
    <div slField>
      <label slFieldLabel>Account owner</label>
      <sl-entity-picker [source]="directory" />
    </div>
  `,
})
export class EntityPickerWaitingExample {
  protected readonly directory = directory;
}

function pause(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);

    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new Error('Aborted'));
      },
      { once: true },
    );
  });
}
