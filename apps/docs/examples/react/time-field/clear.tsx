import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldClear() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Pickup time</FieldLabel>
        <TimeField
          clearable
          defaultValue={{ hour: 8, minute: 0, second: 0 }}
          messages={{ clear: 'Clear pickup time' }}
        />
      </Field>
      <Field>
        <FieldLabel>Return time</FieldLabel>
        <TimeField clearable />
      </Field>
    </Stack>
  );
}
