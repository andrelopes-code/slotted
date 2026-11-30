import { EntityPicker, localEntitySource } from '@slotted/react/entity-picker';
import type { Entity } from '@slotted/react/entity-picker';
import { Field, FieldLabel, FieldError } from '@slotted/react/field';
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

const two = ['usr_ana', 'usr_bruno'];
const three = ['usr_ana', 'usr_bruno', 'usr_carla'];

export default function EntityPickerStatesExample() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Disabled</FieldLabel>
        <EntityPicker
          disabled
          entities={people}
          defaultValue={three}
          selectionMode="multiple"
          source={directory}
        />
      </Field>

      <Field>
        <FieldLabel>Read-only</FieldLabel>
        <EntityPicker
          readOnly
          selectionMode="multiple"
          entities={people}
          defaultValue={two}
          source={directory}
        />
      </Field>

      <Field invalid>
        <FieldLabel>Owner</FieldLabel>
        <EntityPicker source={directory} />
        <FieldError>Choose an owner before saving.</FieldError>
      </Field>

      <Field>
        <FieldLabel>Required</FieldLabel>
        <EntityPicker required source={directory} />
      </Field>
    </Stack>
  );
}
