import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';
import { Text } from '@slotted/react/typography';

export default function TimeFieldForm() {
  const [posted, setPosted] = useState<string | null>(null);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entries = [...new FormData(event.currentTarget)];
    setPosted(entries.map(([name, value]) => `${name}=${String(value)}`).join(', '));
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <Field>
          <FieldLabel>Store opens</FieldLabel>
          <TimeField defaultValue={{ hour: 9, minute: 0, second: 0 }} name="opens" />
        </Field>
        <Field>
          <FieldLabel>Store closes</FieldLabel>
          <TimeField defaultValue={{ hour: 18, minute: 0, second: 0 }} name="closes" />
        </Field>
        <Inline gap={3} align="center">
          <Button type="submit">Save hours</Button>
          {posted !== null && (
            <Text size="sm" tone="muted">
              Posted {posted}
            </Text>
          )}
        </Inline>
      </Stack>
    </form>
  );
}
