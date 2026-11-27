import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SLOT = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30));

export default function DateTimeFieldAppearance() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Small</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" size="sm" />
      </Field>
      <Field>
        <FieldLabel>Medium</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" size="md" />
      </Field>
      <Field>
        <FieldLabel>Large</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" size="lg" />
      </Field>
      <Field>
        <FieldLabel>Outline</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" variant="outline" />
      </Field>
      <Field>
        <FieldLabel>Subtle</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" variant="subtle" />
      </Field>
      <Field>
        <FieldLabel>Plain</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" variant="plain" />
      </Field>
    </Stack>
  );
}
