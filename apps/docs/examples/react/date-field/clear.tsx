import { DateField } from '@slotted/react/date-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldClear() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Promised delivery</FieldLabel>
        <DateField
          clearable
          defaultValue={plainDate(2026, 9, 24)}
          locale="en-US"
          messages={{ clear: 'Clear the promised delivery date' }}
        />
        <FieldDescription>Clear the date to ship as soon as stock arrives.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Backorder expected</FieldLabel>
        <DateField clearable locale="en-US" />
        <FieldDescription>The button appears once a segment holds a digit.</FieldDescription>
      </Field>
    </Stack>
  );
}
