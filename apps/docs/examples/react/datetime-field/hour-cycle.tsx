import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SHIFT_START = plainDateTime(plainDate(2026, 10, 5), plainTime(0, 30));

export default function DateTimeFieldHourCycle() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>12-hour clock, en-US</FieldLabel>
        <DateTimeField defaultValue={SHIFT_START} hourCycle={12} locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>12-hour clock, ja-JP</FieldLabel>
        <DateTimeField defaultValue={SHIFT_START} hourCycle={12} locale="ja-JP" />
      </Field>
      <Field>
        <FieldLabel>24-hour clock, en-US</FieldLabel>
        <DateTimeField defaultValue={SHIFT_START} hourCycle={24} locale="en-US" />
      </Field>
    </Stack>
  );
}
