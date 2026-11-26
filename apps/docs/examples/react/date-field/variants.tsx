import { DateField } from '@slotted/react/date-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldVariants() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Order date, outline</FieldLabel>
        <DateField defaultValue={plainDate(2026, 9, 14)} locale="en-US" variant="outline" />
      </Field>
      <Field>
        <FieldLabel>Delivery date, subtle</FieldLabel>
        <DateField defaultValue={plainDate(2026, 9, 21)} locale="en-US" variant="subtle" />
      </Field>
      <Field>
        <FieldLabel>Return window ends, plain</FieldLabel>
        <DateField defaultValue={plainDate(2026, 10, 21)} locale="en-US" variant="plain" />
      </Field>
    </Stack>
  );
}
