import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';
import { Text } from '@slotted/react/typography';

export default function TimeFieldMidnight() {
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <Stack gap={3}>
      <Field>
        <FieldLabel>Truck departs</FieldLabel>
        <TimeField
          hourCycle={24}
          referenceTime={{ hour: 23, minute: 0, second: 0 }}
          onValueChange={(value, request) => {
            setSaved(`${formatTime(value)}${request.crossesMidnight ? ', next day' : ''}`);
          }}
        />
        <FieldDescription>Press + and type 90m, then Enter.</FieldDescription>
      </Field>
      <Text size="sm" tone="muted">
        {saved === null ? 'Nothing committed yet.' : `Committed ${saved}.`}
      </Text>
    </Stack>
  );
}

function formatTime(time: { hour: number; minute: number } | null) {
  if (time === null) return 'no time';

  return `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
}
