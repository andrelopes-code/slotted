import { DateField } from '@slotted/react/date-field';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Delivery date</FieldLabel>
        <DateField locale="en-US" required />
        <FieldDescription>Required to book the carrier.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Invoice date</FieldLabel>
        <DateField defaultValue={plainDate(2026, 9, 30)} invalid locale="en-US" />
        <FieldError>The invoice date is after the due date.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Order date</FieldLabel>
        <DateField defaultValue={plainDate(2026, 9, 9)} locale="en-US" readOnly />
        <FieldDescription>Set when the order was placed.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Return by</FieldLabel>
        <DateField defaultValue={plainDate(2026, 10, 9)} disabled locale="en-US" />
        <FieldDescription>Returns open once the order is delivered.</FieldDescription>
      </Field>
    </Stack>
  );
}
