import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';
import type { StatusIndicatorLive, StatusIndicatorStatus } from '@slotted/react/status-indicator';
import { Text } from '@slotted/react/typography';

interface Reading {
  readonly status: StatusIndicatorStatus;
  readonly words: string;
}

interface Row {
  readonly live: StatusIndicatorLive;
  readonly readings: readonly [Reading, Reading];
}

const ROWS: readonly Row[] = [
  {
    live: 'off',
    readings: [
      { status: 'success', words: 'Pick queue clear' },
      { status: 'warning', words: 'Pick queue backed up' },
    ],
  },
  {
    live: 'polite',
    readings: [
      { status: 'info', words: 'Syncing inventory' },
      { status: 'success', words: 'Inventory synced' },
    ],
  },
  {
    live: 'assertive',
    readings: [
      { status: 'success', words: 'Rotterdam hub online' },
      { status: 'danger', words: 'Rotterdam hub offline' },
    ],
  },
];

export default function StatusIndicatorLiveExample() {
  const [changed, setChanged] = useState(false);
  const index = changed ? 1 : 0;

  function handleToggle() {
    setChanged((current) => !current);
  }

  return (
    <Stack gap={4}>
      <Inline>
        <Button size="sm" variant="outline" onClick={handleToggle}>
          Change the statuses
        </Button>
      </Inline>
      {ROWS.map((row) => (
        <Inline key={row.live} gap={3} align="center" justify="between">
          <Text size="sm" tone="muted">
            live=&quot;{row.live}&quot;
          </Text>
          <StatusIndicator live={row.live} status={row.readings[index].status}>
            {row.readings[index].words}
          </StatusIndicator>
        </Inline>
      ))}
    </Stack>
  );
}
