import { DateTimeField, DateTimeFieldDefaultsProvider } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

export default function DateTimeFieldDefaultsExample() {
  return (
    <DateTimeFieldDefaultsProvider hourCycle={24} size="sm" variant="subtle">
      <Stack gap={4}>
        <Field>
          <FieldLabel>Opened</FieldLabel>
          <DateTimeField
            defaultValue={plainDateTime(plainDate(2026, 8, 3), plainTime(8, 15))}
            locale="en-US"
          />
        </Field>
        <Field>
          <FieldLabel>Last updated</FieldLabel>
          <DateTimeField
            defaultValue={plainDateTime(plainDate(2026, 9, 18), plainTime(16, 40))}
            locale="en-US"
          />
        </Field>
        <Field>
          <FieldLabel>Closes, stated on the control</FieldLabel>
          <DateTimeField
            defaultValue={plainDateTime(plainDate(2026, 12, 1), plainTime(17, 0))}
            hourCycle={12}
            locale="en-US"
            size="lg"
            variant="outline"
          />
        </Field>
      </Stack>
    </DateTimeFieldDefaultsProvider>
  );
}
