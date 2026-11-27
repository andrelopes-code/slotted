import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';

export default function TimeRangePickerForm() {
  const [saved, setSaved] = useState<string | null>(null);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const [from, to] = [data.get('from'), data.get('to')];
    setSaved(
      typeof from === 'string' && typeof to === 'string' && from !== '' && to !== ''
        ? `Posted ${from} and ${to}.`
        : 'Choose a window.',
    );
  };

  return (
    <form onReset={() => setSaved(null)} onSubmit={submit}>
      <Stack gap={5}>
        <Field required>
          <FieldLabel>Delivery window</FieldLabel>
          <TimeRangePicker
            defaultValue={{ start: plainTime(9), end: plainTime(11, 45) }}
            endName="to"
            hourCycle={24}
            referenceTime={plainTime(8, 20)}
            startName="from"
          />
        </Field>
        <Inline gap={3} align="center">
          <Button type="submit">Book window</Button>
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
