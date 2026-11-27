import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };
const PRESETS = [
  { label: 'Morning', value: { start: plainTime(8), end: plainTime(12) } },
  { label: 'Afternoon', value: { start: plainTime(13), end: plainTime(18) } },
  { label: 'Full day', value: { start: plainTime(8), end: plainTime(18) } },
];

export default function TimeRangePickerShortcuts() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Dock appointment</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          presets={PRESETS}
          referenceTime={NOW}
        />
      </Field>
      <Field>
        <FieldLabel>Cycle count slot</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          durations={[1800, 3600, 14400]}
          hourCycle={24}
          referenceTime={NOW}
        />
      </Field>
    </Stack>
  );
}
