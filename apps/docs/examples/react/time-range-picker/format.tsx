import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };
const inSlots = (seconds: number) => `${String(Math.round(seconds / 900))} slots`;

export default function TimeRangePickerFormat() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>12-hour clock</FieldLabel>
        <TimeRangePicker defaultValue={BOOKING} hourCycle={12} locale="en-US" referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Hours only</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(9), end: plainTime(12) }}
          granularity="hour"
          hourCycle={24}
          referenceTime={NOW}
          step={3600}
        />
      </Field>
      <Field>
        <FieldLabel>With seconds</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(9, 0, 30), end: plainTime(9, 45, 15) }}
          granularity="second"
          hourCycle={24}
          referenceTime={NOW}
          step={60}
        />
      </Field>
      <Field>
        <FieldLabel>Length in slots</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          lengthLabel={inSlots}
          referenceTime={NOW}
        />
        <FieldDescription>
          The panel and the trigger name write the run from 09:00 to 11:45 as 11 slots.
        </FieldDescription>
      </Field>
    </Stack>
  );
}
