import { DateField } from '@slotted/react/date-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldSizes() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Invoice date, sm</FieldLabel>
        <DateField defaultValue={plainDate(2026, 9, 1)} locale="en-US" size="sm" />
      </Field>
      <Field>
        <FieldLabel>Due date, md</FieldLabel>
        <DateField defaultValue={plainDate(2026, 9, 30)} locale="en-US" size="md" />
      </Field>
      <Field>
        <FieldLabel>Payment date, lg</FieldLabel>
        <DateField defaultValue={plainDate(2026, 10, 5)} locale="en-US" size="lg" />
      </Field>
      <Field size="sm">
        <FieldLabel>Credit memo date, from the field</FieldLabel>
        <DateField defaultValue={plainDate(2026, 10, 12)} locale="en-US" />
      </Field>
    </Stack>
  );
}
