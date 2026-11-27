import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import type {
  DateTimeRange,
  DateTimeRangePickerPosition,
} from '@slotted/react/datetime-range-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime, toISODateTime } from '@slotted/core/date';
import type { PlainDateTime } from '@slotted/core/date';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 9, day), plainTime(hour, minute));
const OPEN_END: DateTimeRange = { start: at(14, 17), end: null };
const CLOSED: DateTimeRange = { start: at(14, 17), end: at(17, 10, 30) };

export default function DateTimeRangePickerControlled() {
  const [run, setRun] = useState<DateTimeRange | null>(OPEN_END);
  const [position, setPosition] = useState<DateTimeRangePickerPosition>('end');

  const summary = `Start ${moment(run?.start)}, end ${moment(run?.end)}. Editing the ${position}.`;

  function handleValueChange(value: DateTimeRange | null) {
    setRun(value);
  }

  function handlePositionChange(next: DateTimeRangePickerPosition) {
    setPosition(next);
  }

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Loan period</FieldLabel>
        <DateTimeRangePicker
          hourCycle={24}
          locale="en-US"
          onPositionChange={handlePositionChange}
          onValueChange={handleValueChange}
          position={position}
          today={plainDate(2026, 9, 10)}
          value={run}
        />
        <FieldDescription>{summary}</FieldDescription>
      </Field>
      <Inline gap={2}>
        <Button onClick={() => setPosition('start')} size="sm" tone="secondary" variant="outline">
          Edit start
        </Button>
        <Button onClick={() => setPosition('end')} size="sm" tone="secondary" variant="outline">
          Edit end
        </Button>
        <Button onClick={() => setRun(CLOSED)} size="sm" tone="secondary" variant="outline">
          Monday to Thursday
        </Button>
        <Button onClick={() => setRun(OPEN_END)} size="sm" tone="secondary" variant="ghost">
          Open end
        </Button>
      </Inline>
    </Stack>
  );
}

function moment(value: PlainDateTime | null | undefined): string {
  return value == null ? 'open' : toISODateTime(value);
}
