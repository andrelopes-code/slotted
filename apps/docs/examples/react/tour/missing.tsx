import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourMissing, type TourStep } from '@slotted/react/tour';
import { Text } from '@slotted/react/typography';

const STEPS: TourStep[] = [
  {
    id: 'search',
    target: '#tour-missing-search',
    title: 'Find any order',
    description: 'Search by order number, customer or tracking number.',
  },
  {
    id: 'warehouse',
    target: '#tour-missing-warehouse',
    title: 'Switch warehouse',
    description: 'The warehouse list is in the sidebar. Expand it to move between sites.',
  },
  {
    id: 'export',
    target: '#tour-missing-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

export default function TourMissingTarget() {
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState<TourMissing>('center');

  function handleStart(next: TourMissing) {
    setMissing(next);
    setOpen(true);
  }

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-missing-search" tone="secondary" variant="outline">
          Search
        </Button>
        <Button id="tour-missing-export" tone="secondary" variant="outline">
          Export
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        The sidebar is collapsed, so the warehouse list is not on the page.
      </Text>
      <Inline gap={3}>
        <Button onClick={() => handleStart('center')}>Center the step</Button>
        <Button tone="secondary" variant="outline" onClick={() => handleStart('skip')}>
          Skip the step
        </Button>
      </Inline>
      <Tour missing={missing} open={open} onOpenChange={setOpen} steps={STEPS} />
    </Stack>
  );
}
