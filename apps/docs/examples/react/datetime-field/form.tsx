import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

export default function DateTimeFieldForm() {
  const [sent, setSent] = useState<string | null>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent(`pickup=${String(data.get('pickup'))}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <Field>
          <FieldLabel>Pickup slot</FieldLabel>
          <DateTimeField
            clearable
            defaultValue={plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30))}
            locale="en-US"
            name="pickup"
          />
        </Field>
        <Inline align="center" gap={3}>
          <Button type="submit">Book pickup</Button>
          {sent !== null && (
            <Text size="sm" tone="muted">
              Sent {sent}
            </Text>
          )}
        </Inline>
      </Stack>
    </form>
  );
}
