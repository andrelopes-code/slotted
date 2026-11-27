import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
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

export default function DateTimeRangePickerAppearance() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Small</FieldLabel>
        <DateTimeRangePicker {...SHARED} size="sm" />
      </Field>
      <Field>
        <FieldLabel>Medium</FieldLabel>
        <DateTimeRangePicker {...SHARED} size="md" />
      </Field>
      <Field>
        <FieldLabel>Large</FieldLabel>
        <DateTimeRangePicker {...SHARED} size="lg" />
      </Field>
      <Field>
        <FieldLabel>Subtle</FieldLabel>
        <DateTimeRangePicker {...SHARED} variant="subtle" />
      </Field>
      <Field>
        <FieldLabel>Plain</FieldLabel>
        <DateTimeRangePicker {...SHARED} variant="plain" />
      </Field>
    </Stack>
  );
}
