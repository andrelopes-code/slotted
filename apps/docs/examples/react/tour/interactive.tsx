import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourStep } from '@slotted/react/tour';
import { Text } from '@slotted/react/typography';

const STEPS: TourStep[] = [
  {
    id: 'create',
    target: '#tour-interactive-new',
    title: 'Create your first report',
    description: 'Press New report. The tour continues once it is created.',
    interactive: true,
    advanceOn: 'click',
  },
  {
    id: 'listed',
    target: '#tour-interactive-count',
    title: 'It is on the list',
    description: 'Every saved report appears here and in the reports menu.',
  },
];

export default function TourInteractive() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(2);

  return (
    <Stack gap={4}>
      <Inline align="center" gap={3}>
        <Button id="tour-interactive-new" onClick={() => setCount(count + 1)}>
          New report
        </Button>
        <Text id="tour-interactive-count" size="sm">
          Saved reports: {count}
        </Text>
      </Inline>
      <Inline gap={3}>
        <Button tone="secondary" variant="outline" onClick={() => setOpen(true)}>
          Start tour
        </Button>
      </Inline>
      <Tour open={open} onOpenChange={setOpen} steps={STEPS} />
    </Stack>
  );
}
