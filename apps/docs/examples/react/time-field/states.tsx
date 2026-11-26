import { Field, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldStates() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Receiving opens, read-only</FieldLabel>
        <TimeField defaultValue={{ hour: 6, minute: 0, second: 0 }} readOnly />
      </Field>
      <Field>
        <FieldLabel>Last pickup, disabled</FieldLabel>
        <TimeField defaultValue={{ hour: 17, minute: 30, second: 0 }} disabled />
      </Field>
      <Field invalid>
        <FieldLabel>Order cutoff, invalid</FieldLabel>
        <TimeField defaultValue={{ hour: 19, minute: 0, second: 0 }} />
        <FieldError>The cutoff must be before the last pickup.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Delivery window starts, required</FieldLabel>
        <TimeField required />
      </Field>
    </Stack>
  );
}
