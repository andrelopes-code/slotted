import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import type { TimeRange } from '@slotted/react/time-range-picker';
import { plainTime, toISOTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };

export default function TimeRangePickerConfirm() {
  const [confirmed, setConfirmed] = useState<TimeRange | null>(BOOKING);
  const [immediate, setImmediate] = useState<TimeRange | null>(BOOKING);

  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>With Apply</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          onValueChange={(value) => setConfirmed(value)}
          referenceTime={NOW}
        />
        <FieldDescription>{describe(confirmed)}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Without Apply</FieldLabel>
        <TimeRangePicker
          confirm={false}
          defaultValue={BOOKING}
          hourCycle={24}
          onValueChange={(value) => setImmediate(value)}
          referenceTime={NOW}
        />
        <FieldDescription>{describe(immediate)}</FieldDescription>
      </Field>
    </Stack>
  );
}

function describe(range: TimeRange | null): string {
  if (range === null) return 'Nothing written.';

  const [start, end] = [range.start, range.end].map((time) =>
    time === null ? 'open' : toISOTime(time, 'minute'),
  );

  return `Written: ${start} to ${end}.`;
}
