import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 9, 30), plainTime(23, 0));

export default function DateTimeFieldRelative() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Driver arrives</FieldLabel>
        <DateTimeField hourCycle={24} locale="en-US" referenceDateTime={NOW} />
        <FieldDescription>
          Press + on a segment and type 90m: the preview shows the new date and 00:30 before Enter
          commits it.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Cutoff for same-day dispatch</FieldLabel>
        <DateTimeField hourCycle={24} locale="en-US" referenceDateTime={NOW} relative={false} />
        <FieldDescription>Relative entry is off: +, - and = do nothing.</FieldDescription>
      </Field>
    </Stack>
  );
}
