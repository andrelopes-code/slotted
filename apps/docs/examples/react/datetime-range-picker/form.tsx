import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SCHEDULED = {
  start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
  end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
};

export default function DateTimeRangePickerForm() {
  const [sent, setSent] = useState<string | null>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent(`from=${String(data.get('from'))} to=${String(data.get('to'))}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <Field>
          <FieldLabel>Pickup window</FieldLabel>
          <DateTimeRangePicker
            clearable
            defaultValue={SCHEDULED}
            endName="to"
            hourCycle={24}
            locale="en-US"
            startName="from"
            today={plainDate(2026, 9, 10)}
          />
        </Field>
        <Inline align="center" gap={3}>
          <Button type="submit">Book pickup</Button>
          <Button tone="secondary" type="reset" variant="ghost">
            Reset
          </Button>
        </Inline>
        {sent !== null && (
          <Text size="sm" tone="muted">
            Sent {sent}
          </Text>
        )}
      </Stack>
    </form>
  );
}
