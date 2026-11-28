import { EntityPicker, localEntitySource } from '@slotted/react/entity-picker';
import type { Entity } from '@slotted/react/entity-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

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

export default function EntityPickerMultipleExample() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Reviewers</FieldLabel>
        <EntityPicker
          entities={people}
          defaultValue={five}
          selectionMode="multiple"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Watchers</FieldLabel>
        <EntityPicker
          entities={people}
          defaultValue={five}
          overflow="wrap"
          selectionMode="multiple"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Approvers</FieldLabel>
        <EntityPicker
          entities={people}
          defaultValue={three}
          max={3}
          selectionMode="multiple"
          source={directory}
        />
      </Field>
    </Stack>
  );
}
