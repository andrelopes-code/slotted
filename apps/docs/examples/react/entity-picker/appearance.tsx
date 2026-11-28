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

export default function EntityPickerAppearanceExample() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Small</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          size="sm"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Medium</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          size="md"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Large</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          size="lg"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Subtle</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          variant="subtle"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Plain</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          variant="plain"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Without faces</FieldLabel>
        <EntityPicker
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          media="none"
          source={directory}
        />
      </Field>
    </Stack>
  );
}
