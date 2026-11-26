import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';
import type { TimeFieldProps } from '@slotted/react/time-field';
import { Text } from '@slotted/react/typography';

export default function TimeFieldControlled() {
  const [time, setTime] = useState<TimeFieldProps['value']>({ hour: 14, minute: 30, second: 0 });

  const handleOpening = () => {
    setTime({ hour: 9, minute: 0, second: 0 });
  };

  const handleClear = () => {
    setTime(null);
  };

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Pickup time</FieldLabel>
        <TimeField value={time} onValueChange={setTime} />
      </Field>
      <Inline gap={3} align="center">
        <Button tone="secondary" variant="outline" onClick={handleOpening}>
          Opening time
        </Button>
        <Button tone="secondary" variant="outline" onClick={handleClear}>
          Clear
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        {time ? `Pickup at ${formatTime(time)}.` : 'No pickup time set.'}
      </Text>
    </Stack>
  );
}

function formatTime(time: { hour: number; minute: number }) {
  return `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
}
