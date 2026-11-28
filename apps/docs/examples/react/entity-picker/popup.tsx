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

const two = ['usr_ana', 'usr_bruno'];

export default function EntityPickerPopupExample() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Opens on focus</FieldLabel>
        <EntityPicker openOn="focus" source={directory} />
      </Field>

      <Field>
        <FieldLabel>Opens from the trigger and the arrows</FieldLabel>
        <EntityPicker openOn="manual" source={directory} />
      </Field>

      <Field>
        <FieldLabel>Opens above, as wide as the field</FieldLabel>
        <EntityPicker side="top" width="anchor" source={directory} />
      </Field>

      <Field>
        <FieldLabel>Wraps, no clear button, no mark</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          highlightMatch={false}
          loop
          clearable={false}
          source={directory}
        />
      </Field>
    </Stack>
  );
}
