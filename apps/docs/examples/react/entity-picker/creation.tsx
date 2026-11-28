import { EntityPicker, localEntitySource } from '@slotted/react/entity-picker';
import type { Entity } from '@slotted/react/entity-picker';
import { Field, FieldLabel } from '@slotted/react/field';

const accounts = localEntitySource([
  { id: 'acc_northwind', label: 'Northwind Traders', description: 'ACC-00412 · Lisbon' },
  { id: 'acc_contoso', label: 'Contoso Logistics', description: 'ACC-01877 · Porto' },
  { id: 'acc_fabrikam', label: 'Fabrikam Freight', description: 'ACC-02203 · Madrid' },
]);

function createAccount(name: string): Entity {
  return {
    id: `acc_${name.toLowerCase().replace(/\s+/g, '_')}`,
    label: name,
    description: 'New account',
  };
}

export default function EntityPickerCreationExample() {
  return (
    <Field>
      <FieldLabel>Account</FieldLabel>
      <EntityPicker onCreate={createAccount} source={accounts} />
    </Field>
  );
}
