import { EntityPicker, localEntitySource } from '@slotted/react/entity-picker';
import type { Entity } from '@slotted/react/entity-picker';
import { Field, FieldLabel } from '@slotted/react/field';

const logo = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' fill='#1f4e5f'/><path d='M10 30V10l20 20V10' fill='none' stroke='#ffffff' stroke-width='4'/></svg>",
)}`;

const records: Entity[] = [
  {
    id: 'usr_ana',
    label: 'Ana Souza',
    description: 'ana.souza@northwind.io',
    meta: 'Admin',
    group: 'People',
  },
  {
    id: 'usr_ana2',
    label: 'Ana Souza',
    description: 'a.souza@partner.example',
    meta: 'Guest',
    group: 'People',
  },
  {
    id: 'usr_elisa',
    label: 'Elisa Prado',
    description: 'On leave until 14 October',
    disabled: true,
    group: 'People',
  },
  {
    id: 'team_finance',
    label: 'Finance',
    description: '#finance · 9 members',
    meta: 'Team',
    group: 'Teams',
    avatar: { shape: 'square' },
  },
  {
    id: 'team_ops',
    label: 'Operations',
    description: '#operations · 14 members',
    meta: 'Team',
    group: 'Teams',
    avatar: { shape: 'square' },
  },
  {
    id: 'acc_northwind',
    label: 'Northwind Traders',
    description: 'ACC-00412 · Lisbon',
    meta: 'Customer',
    group: 'Accounts',
    avatar: { src: logo, shape: 'square', surface: 'plate' },
  },
  {
    id: 'acc_contoso',
    label: 'Contoso Logistics',
    description: 'ACC-01877 · Porto',
    meta: 'Customer',
    group: 'Accounts',
    avatar: null,
  },
];

const directory = localEntitySource(records);

export default function EntityPickerResultsExample() {
  return (
    <Field>
      <FieldLabel>Assign to</FieldLabel>
      <EntityPicker source={directory} />
    </Field>
  );
}
