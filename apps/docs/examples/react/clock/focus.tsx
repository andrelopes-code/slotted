import { Button } from '@slotted/react/button';
import { Clock } from '@slotted/react/clock';
import type { ClockHandle } from '@slotted/react/clock';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { plainTime } from '@slotted/core/date';
import { useRef } from 'react';

export default function ClockFocus() {
  const clock = useRef<ClockHandle>(null);

  return (
    <Stack gap={3}>
      <Clock aria-label="Pickup time" defaultValue={plainTime(11, 15)} ref={clock} />
      <Inline>
        <Button onClick={() => clock.current?.focus()} variant="outline">
          Focus the clock
        </Button>
      </Inline>
    </Stack>
  );
}
