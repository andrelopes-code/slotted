import { useState } from 'react';
import { EntityPicker, localEntitySource, rememberRecent } from '@slotted/react/entity-picker';
import type { Entity, EntityPickerValueRequest } from '@slotted/react/entity-picker';
import { Field, FieldLabel } from '@slotted/react/field';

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

export default function EntityPickerSectionsExample() {
  const [recent, setRecent] = useState<readonly Entity[]>(seen);

  function remember(request: EntityPickerValueRequest<string | null>) {
    const entity = request.entities[0];

    if (entity) setRecent((list) => rememberRecent(list, entity));
  }

  return (
    <Field>
      <FieldLabel>Assignee</FieldLabel>
      <EntityPicker
        favorites={pinned}
        onValueChange={(_id, request) => {
          remember(request);
        }}
        recent={recent}
        source={directory}
      />
    </Field>
  );
}
