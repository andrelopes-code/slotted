import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SHARED = {
  defaultValue: {
    start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
    end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
  },
  hourCycle: 24,
  locale: 'en-US',
  today: plainDate(2026, 9, 10),
} as const;

export default function DateTimeRangePickerStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Delivery window</FieldLabel>
        <DateTimeRangePicker hourCycle={24} locale="en-US" required today={SHARED.today} />
        <FieldDescription>Required to book the carrier.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Billing period</FieldLabel>
        <DateTimeRangePicker {...SHARED} invalid />
        <FieldError>The period overlaps the previous invoice.</FieldError>
      </Field>
      <Field>
        <FieldLabel>Order window</FieldLabel>
        <DateTimeRangePicker {...SHARED} readOnly />
        <FieldDescription>Set when the order was placed.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Return window</FieldLabel>
        <DateTimeRangePicker {...SHARED} disabled />
        <FieldDescription>Returns open once the order is delivered.</FieldDescription>
      </Field>
    </Stack>
  );
}
