import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import {
  Tour,
  TourClose,
  TourContent,
  TourDescription,
  TourFooter,
  TourHeader,
  TourNext,
  TourPrev,
  TourProgress,
  type TourStep,
  TourTitle,
  useTour,
} from '@slotted/react/tour';
import { Text } from '@slotted/react/typography';

const STEPS: TourStep[] = [
  {
    id: 'filters',
    target: '#tour-composition-filters',
    title: 'Narrow it down',
    description: 'Filter by region, carrier or date range.',
  },
  {
    id: 'export',
    target: '#tour-composition-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
  {
    id: 'share',
    target: '#tour-composition-share',
    title: 'Share with your team',
    description: 'Send a report to a colleague or a shared inbox.',
  },
];

export default function TourComposition() {
  const [open, setOpen] = useState(false);
  const [guide, setGuide] = useState(false);

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-composition-filters" tone="secondary" variant="outline">
          Filters
        </Button>
        <Button id="tour-composition-export" tone="secondary" variant="outline">
          Export
        </Button>
        <Button id="tour-composition-share" tone="secondary" variant="outline">
          Share
        </Button>
      </Inline>
      <Inline align="center" gap={3}>
        <Button onClick={() => setOpen(true)}>Start tour</Button>
        {guide && <Text size="sm">The reports guide opened.</Text>}
      </Inline>
      <Tour open={open} onOpenChange={setOpen} steps={STEPS}>
        <TourContent>
          <TourHeader>
            <TourProgress />
            <TourClose />
          </TourHeader>
          <TourTitle render={(props) => <h3 {...props} />} />
          <TourDescription />
          <TourFooter>
            <Dots />
            <Button size="sm" tone="secondary" variant="ghost" onClick={() => setGuide(true)}>
              Read the guide
            </Button>
            <TourPrev />
            <TourNext />
          </TourFooter>
        </TourContent>
      </Tour>
    </Stack>
  );
}

function Dots() {
  const { position, total } = useTour();

  return <span aria-hidden="true">{'●'.repeat(position) + '○'.repeat(total - position)}</span>;
}
