import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourStep } from '@slotted/react/tour';

const STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Reports',
    description: 'Three stops, about a minute.',
  },
  {
    id: 'filters',
    target: '#tour-basic-filters',
    title: 'Narrow it down',
    description: 'Filter by region, carrier or date range.',
  },
  {
    id: 'share',
    target: '#tour-basic-share',
    title: 'Share with your team',
    description: 'Send a report to a colleague or a shared inbox.',
  },
  {
    id: 'export',
    target: '#tour-basic-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

export default function TourBasic() {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-basic-filters" tone="secondary" variant="outline">
          Filters
        </Button>
        <Button id="tour-basic-share" tone="secondary" variant="outline">
          Share
        </Button>
        <Button id="tour-basic-export" tone="secondary" variant="outline">
          Export
        </Button>
      </Inline>
      <Inline gap={3}>
        <Button onClick={() => setOpen(true)}>Start tour</Button>
      </Inline>
      <Tour open={open} onOpenChange={setOpen} steps={STEPS} />
    </Stack>
  );
}
