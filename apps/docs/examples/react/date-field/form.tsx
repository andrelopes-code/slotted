import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { DateField } from '@slotted/react/date-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function DateFieldForm() {
  const [sent, setSent] = useState<string | null>(null);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent(`due-date=${String(data.get('due-date'))}`);
  };

  return (
    <form onSubmit={submit}>
      <Stack gap={4}>
        <Field>
          <FieldLabel>Invoice due date</FieldLabel>
          <DateField locale="en-US" name="due-date" />
        </Field>
        <Inline gap={3} align="center">
          <Button type="submit">Save invoice</Button>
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
