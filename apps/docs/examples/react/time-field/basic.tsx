import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldBasic() {
  return (
    <Field>
      <FieldLabel>Pickup time</FieldLabel>
      <TimeField defaultValue={{ hour: 14, minute: 30, second: 0 }} />
      <FieldDescription>The carrier collects from the dock at this time.</FieldDescription>
    </Field>
  );
}
