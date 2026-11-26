import { DateField } from '@slotted/react/date-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldMonth() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Billing month</FieldLabel>
        <DateField
          defaultValue={plainDate(2026, 9, 1)}
          granularity="month"
          locale="en-US"
          name="billing-month"
        />
        <FieldDescription>Submitted as 2026-09 under billing-month.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Fiscal period</FieldLabel>
        <DateField granularity="month" locale="de-DE" />
      </Field>
    </Stack>
  );
}
