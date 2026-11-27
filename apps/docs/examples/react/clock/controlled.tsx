import { Clock } from '@slotted/react/clock';
import type { ClockChangeRequest } from '@slotted/react/clock';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';
import { useState } from 'react';

export default function ClockControlled() {
  const [time, setTime] = useState<PlainTime | null>(plainTime(8, 30));
  const [unit, setUnit] = useState('none');

  const label = time === null ? 'none' : `${pad(time.hour)}:${pad(time.minute)}`;

  function handleValueChange(next: PlainTime | null, request: ClockChangeRequest) {
    setTime(next);
    setUnit(request.unit);
  }

  return (
    <Stack gap={3}>
      <Clock aria-label="Cross-dock cutoff" onValueChange={handleValueChange} value={time} />
      <Text size="sm" tone="muted">
        Cutoff {label}. Last press in the grid of: {unit}.
      </Text>
    </Stack>
  );
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
