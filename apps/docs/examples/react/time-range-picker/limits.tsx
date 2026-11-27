import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };
const isLunch = (time: PlainTime) => time.hour === 12;

export default function TimeRangePickerLimits() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Receiving window</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(5, 30), end: plainTime(9) }}
          hourCycle={24}
          max={plainTime(20)}
          min={plainTime(6)}
          referenceTime={NOW}
        />
        <FieldDescription>
          The dock opens at 06:00, so 05:30 is outside the bounds.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Cycle count slot</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(9), end: plainTime(9, 15) }}
          hourCycle={24}
          maxLength={14400}
          minLength={1800}
          referenceTime={NOW}
        />
        <FieldDescription>A slot lasts 30 minutes to 4 hours.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Pickup window</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          isTimeUnavailable={isLunch}
          referenceTime={NOW}
        />
        <FieldDescription>
          The dock is closed from 12:00 to 12:59, so the clock offers no end after it.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Staged pickup</FieldLabel>
        <TimeRangePicker
          contiguous={false}
          defaultValue={BOOKING}
          hourCycle={24}
          isTimeUnavailable={isLunch}
          referenceTime={NOW}
        />
        <FieldDescription>A run may span the closure.</FieldDescription>
      </Field>
    </Stack>
  );
}
