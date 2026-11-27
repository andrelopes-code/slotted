import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 9, day), plainTime(hour, minute));

const billableDays = (seconds: number) => `${String(Math.ceil(seconds / 86_400))} billable days`;

const SHARED = {
  hourCycle: 24,
  lengthLabel: billableDays,
  locale: 'en-US',
  max: at(30, 18),
  maxLength: 604800,
  min: at(10, 8),
  minLength: 86400,
  today: plainDate(2026, 9, 10),
} as const;

export default function DateTimeRangePickerLimits() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Within the limits</FieldLabel>
        <DateTimeRangePicker
          {...SHARED}
          defaultValue={{ start: at(14, 17), end: at(17, 10, 30) }}
        />
      </Field>
      <Field>
        <FieldLabel>Over the longest run</FieldLabel>
        <DateTimeRangePicker
          {...SHARED}
          defaultValue={{ start: at(14, 17), end: at(24, 10, 30) }}
        />
      </Field>
    </Stack>
  );
}
