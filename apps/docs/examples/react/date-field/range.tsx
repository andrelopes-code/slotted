import { DateField } from '@slotted/react/date-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { dayOfWeek, plainDate, type PlainDate } from '@slotted/core/date';

const isWeekend = (date: PlainDate) => dayOfWeek(date) === 0 || dayOfWeek(date) === 6;

export default function DateFieldRange() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Pickup date</FieldLabel>
        <DateField
          defaultValue={plainDate(2026, 11, 3)}
          locale="en-US"
          max={plainDate(2026, 10, 31)}
          min={plainDate(2026, 10, 1)}
        />
        <FieldDescription>The carrier books pickups from October 1 to October 31.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Delivery date</FieldLabel>
        <DateField
          defaultValue={plainDate(2026, 10, 10)}
          isDateUnavailable={isWeekend}
          locale="en-US"
        />
        <FieldDescription>Deliveries run Monday to Friday.</FieldDescription>
      </Field>
    </Stack>
  );
}
