import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldGranularity() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Shift starts, to the hour</FieldLabel>
        <TimeField defaultValue={{ hour: 14, minute: 30, second: 15 }} granularity="hour" />
      </Field>
      <Field>
        <FieldLabel>Dock appointment, to the minute</FieldLabel>
        <TimeField defaultValue={{ hour: 14, minute: 30, second: 15 }} granularity="minute" />
      </Field>
      <Field>
        <FieldLabel>Scan timestamp, to the second</FieldLabel>
        <TimeField defaultValue={{ hour: 14, minute: 30, second: 15 }} granularity="second" />
      </Field>
    </Stack>
  );
}
