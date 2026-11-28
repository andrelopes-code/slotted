import { EntityPicker } from '@slotted/react/entity-picker';
import type { EntitySource } from '@slotted/react/entity-picker';
import { Field, FieldLabel } from '@slotted/react/field';

const offline: EntitySource = {
  search: () => Promise.reject(new Error('The directory is unavailable')),
};

export default function EntityPickerFailureExample() {
  return (
    <Field>
      <FieldLabel>Owner</FieldLabel>
      <EntityPicker source={offline} />
    </Field>
  );
}
