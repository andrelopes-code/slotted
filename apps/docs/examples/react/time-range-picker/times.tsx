import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const SHIFT_CHANGES = [6, 9, 12, 14, 18, 22].map((hour) => plainTime(hour));

export default function TimeRangePickerTimes() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Five-minute slots</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(9), end: plainTime(9, 45) }}
          hourCycle={24}
          referenceTime={NOW}
          step={300}
        />
      </Field>
      <Field>
        <FieldLabel>Hourly slots</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(9), end: plainTime(12) }}
          hourCycle={24}
          referenceTime={NOW}
          step={3600}
        />
      </Field>
      <Field>
        <FieldLabel>Shift change</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(6), end: plainTime(14) }}
          hourCycle={24}
          options={SHIFT_CHANGES}
          referenceTime={NOW}
        />
      </Field>
    </Stack>
  );
}
