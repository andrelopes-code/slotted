import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';
import type { PlainDate, PlainTime } from '@slotted/core/date';

const isClosed = ({ day }: PlainDate) => day === 19;
const isAtLunch = ({ hour }: PlainTime, { day }: PlainDate) => day === 15 && hour === 12;

const SHARED = {
  hourCycle: 24,
  isDateUnavailable: isClosed,
  isTimeUnavailable: isAtLunch,
  locale: 'en-US',
  today: plainDate(2026, 9, 10),
} as const;

export default function DateTimeRangePickerUnavailable() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Contiguous run</FieldLabel>
        <DateTimeRangePicker {...SHARED} />
        <FieldDescription>September 19 is a holiday closure.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Run that may cross the closure</FieldLabel>
        <DateTimeRangePicker {...SHARED} contiguous={false} />
      </Field>
    </Stack>
  );
}
