import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

export default function DateTimeFieldStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Delivery slot</FieldLabel>
        <DateTimeField locale="en-US" required />
        <FieldDescription>Required to book the carrier.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Invoice issued</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 9, 30), plainTime(17, 45))}
          invalid
          locale="en-US"
        />
        <FieldError>The invoice is dated after the due date.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Order placed</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 9, 9), plainTime(8, 12))}
          locale="en-US"
          readOnly
        />
        <FieldDescription>Set when the order was placed.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Return pickup</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 10, 9), plainTime(10, 0))}
          disabled
          locale="en-US"
        />
        <FieldDescription>Returns open once the order is delivered.</FieldDescription>
      </Field>
    </Stack>
  );
}
