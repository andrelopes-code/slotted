import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import type { TimeRange, TimeRangePickerPosition } from '@slotted/react/time-range-picker';
import { plainTime, toISOTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);

export default function TimeRangePickerControlled() {
  const [run, setRun] = useState<TimeRange | null>({ start: plainTime(9), end: plainTime(11, 45) });
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<TimeRangePickerPosition>('start');

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Dock appointment</FieldLabel>
        <TimeRangePicker
          clearable
          hourCycle={24}
          onOpenChange={(next) => setOpen(next)}
          onPositionChange={(next) => setPosition(next)}
          onValueChange={(next) => setRun(next)}
          open={open}
          position={position}
          referenceTime={NOW}
          value={run}
        />
        <FieldDescription>
          {describe(run)} Editing the {position}.
        </FieldDescription>
      </Field>
      <Inline gap={2}>
        <Button
          size="sm"
          tone="secondary"
          variant="outline"
          onClick={() => setRun({ start: plainTime(8), end: plainTime(12) })}
        >
          Morning
        </Button>
        <Button size="sm" tone="secondary" variant="outline" onClick={() => setRun(null)}>
          Clear
        </Button>
        <Button
          size="sm"
          tone="secondary"
          variant="ghost"
          onClick={() => {
            setPosition('end');
            setOpen(true);
          }}
        >
          Adjust the end
        </Button>
      </Inline>
    </Stack>
  );
}

function describe(range: TimeRange | null): string {
  if (range === null) return 'No appointment.';

  const [start, end] = [range.start, range.end].map((time) =>
    time === null ? 'open' : toISOTime(time, 'minute'),
  );

  return `Booked ${start} to ${end}.`;
}
