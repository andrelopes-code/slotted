import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { DateField } from '@slotted/react/date-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import {
  addDays,
  createDateFormat,
  plainDate,
  type PlainDate,
  type SegmentState,
} from '@slotted/core/date';

const TODAY = plainDate(2026, 9, 30);
const words = createDateFormat({ locale: 'en-US' });

export default function DateFieldControlled() {
  const [due, setDue] = useState<PlainDate | null>(addDays(TODAY, 30));
  const [draft, setDraft] = useState('');

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Payment due</FieldLabel>
        <DateField
          locale="en-US"
          onValueChange={(value, request) => {
            setDue(value);
            setDraft(describeDraft(request.segments));
          }}
          value={due}
        />
        <FieldDescription>
          {due === null
            ? `No complete date yet. Draft: ${draft === '' ? 'empty' : draft}.`
            : `Reminder on ${words.describe(due)}.`}
        </FieldDescription>
      </Field>
      <Inline gap={2}>
        <Button
          onClick={() => setDue(addDays(TODAY, 30))}
          size="sm"
          tone="secondary"
          variant="outline"
        >
          Net 30
        </Button>
        <Button
          onClick={() => setDue(addDays(TODAY, 60))}
          size="sm"
          tone="secondary"
          variant="outline"
        >
          Net 60
        </Button>
        <Button onClick={() => setDue(null)} size="sm" tone="secondary" variant="ghost">
          No due date
        </Button>
      </Inline>
    </Stack>
  );
}

function describeDraft({ day, month, year }: SegmentState): string {
  const parts = [
    month === null ? null : `month ${month}`,
    day === null ? null : `day ${day}`,
    year === null ? null : `year ${year}`,
  ];

  return parts.filter((part) => part !== null).join(', ');
}
