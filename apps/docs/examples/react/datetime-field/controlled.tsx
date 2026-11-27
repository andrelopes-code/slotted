import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { DateTimeField, type DateTimeFieldChangeRequest } from '@slotted/react/datetime-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import {
  plainDate,
  plainDateTime,
  plainTime,
  toISODateTime,
  type DateTimeHalf,
  type PlainDateTime,
} from '@slotted/core/date';

const MORNING = plainDateTime(plainDate(2026, 10, 1), plainTime(9, 0));
const AFTERNOON = plainDateTime(plainDate(2026, 10, 2), plainTime(16, 0));

export default function DateTimeFieldControlled() {
  const [dispatch, setDispatch] = useState<PlainDateTime | null>(MORNING);
  const [missing, setMissing] = useState<DateTimeHalf | null>(null);

  const summary = describe(dispatch, missing);

  function handleChange(value: PlainDateTime | null, request: DateTimeFieldChangeRequest) {
    setDispatch(value);
    setMissing(request.incomplete);
  }

  function select(value: PlainDateTime | null) {
    setDispatch(value);
    setMissing(null);
  }

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Dispatch</FieldLabel>
        <DateTimeField locale="en-US" onValueChange={handleChange} value={dispatch} />
        <FieldDescription>{summary}</FieldDescription>
      </Field>
      <Inline gap={2}>
        <Button onClick={() => select(MORNING)} size="sm" tone="secondary" variant="outline">
          Thursday 09:00
        </Button>
        <Button onClick={() => select(AFTERNOON)} size="sm" tone="secondary" variant="outline">
          Friday 16:00
        </Button>
        <Button onClick={() => select(null)} size="sm" tone="secondary" variant="ghost">
          No dispatch
        </Button>
      </Inline>
    </Stack>
  );
}

function describe(value: PlainDateTime | null, missing: DateTimeHalf | null): string {
  if (value !== null) return `Dispatch set for ${toISODateTime(value)}.`;
  if (missing !== null) return `The ${missing} is missing, so there is no dispatch yet.`;

  return 'No dispatch scheduled.';
}
