import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';

export default function TimePickerForm() {
  const [saved, setSaved] = useState<string | null>(null);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('departure');
    setSaved(
      typeof value === 'string' && value !== '' ? `Posted ${value}.` : 'Choose a departure.',
    );
  };

  return (
    <form onReset={() => setSaved(null)} onSubmit={submit}>
      <Stack gap={5}>
        <Field required>
          <FieldLabel>Departure</FieldLabel>
          <TimePicker
            defaultValue={plainTime(14, 30)}
            name="departure"
            referenceTime={plainTime(10, 20)}
          />
        </Field>
        <Inline gap={3} align="center">
          <Button type="submit">Book departure</Button>
          <Button type="reset" tone="secondary" variant="outline">
            Reset
          </Button>
          {saved && (
            <Text size="sm" tone="muted">
              {saved}
            </Text>
          )}
        </Inline>
      </Stack>
    </form>
  );
}
