import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SCAN = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30, 45));

export default function DateTimeFieldGranularity() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Shift starts</FieldLabel>
        <DateTimeField defaultValue={SCAN} granularity="hour" hourCycle={24} locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>Delivery window opens</FieldLabel>
        <DateTimeField defaultValue={SCAN} granularity="minute" hourCycle={24} locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>Pallet scanned at</FieldLabel>
        <DateTimeField defaultValue={SCAN} granularity="second" hourCycle={24} locale="en-US" />
      </Field>
    </Stack>
  );
}
