import { useRef } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourHandle, type TourStep } from '@slotted/react/tour';

const STEPS: TourStep[] = [
  {
    id: 'filters',
    target: '#tour-handle-filters',
    title: 'Narrow it down',
    description: 'Filter by region, carrier or date range.',
  },
  {
    id: 'share',
    target: '#tour-handle-share',
    title: 'Share with your team',
    description: 'Send a report to a colleague or a shared inbox.',
  },
  {
    id: 'export',
    target: '#tour-handle-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

export default function TourHandleExample() {
  const tour = useRef<TourHandle>(null);

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-handle-filters" tone="secondary" variant="outline">
          Filters
        </Button>
        <Button id="tour-handle-share" tone="secondary" variant="outline">
          Share
        </Button>
        <Button id="tour-handle-export" tone="secondary" variant="outline">
          Export
        </Button>
      </Inline>
      <Inline gap={3}>
        <Button onClick={() => tour.current?.start()}>Start tour</Button>
        <Button tone="secondary" variant="outline" onClick={() => tour.current?.start('export')}>
          Show the export step
        </Button>
      </Inline>
      <Tour ref={tour} steps={STEPS} />
    </Stack>
  );
}
