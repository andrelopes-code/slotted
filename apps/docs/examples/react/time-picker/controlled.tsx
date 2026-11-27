import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime, toISOTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

export default function TimePickerControlled() {
  const [pickup, setPickup] = useState<PlainTime | null>(plainTime(14, 30));

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Pickup time</FieldLabel>
        <TimePicker
          clearable
          onValueChange={(value) => setPickup(value)}
          referenceTime={plainTime(10, 20)}
          value={pickup}
        />
        <FieldDescription>
          {pickup === null
            ? 'No pickup scheduled.'
            : `Driver booked for ${toISOTime(pickup, 'minute')}.`}
        </FieldDescription>
      </Field>
      <Inline gap={2}>
        <Button
          size="sm"
          tone="secondary"
          variant="outline"
          onClick={() => setPickup(plainTime(8))}
        >
          Morning wave
        </Button>
        <Button
          size="sm"
          tone="secondary"
          variant="outline"
          onClick={() => setPickup(plainTime(16))}
        >
          Afternoon wave
        </Button>
        <Button size="sm" tone="secondary" variant="ghost" onClick={() => setPickup(null)}>
          No pickup
        </Button>
      </Inline>
    </Stack>
  );
}
