import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Tour, type TourStep } from '@slotted/react/tour';

const STEPS: TourStep[] = [
  {
    id: 'top',
    target: '#tour-placement-orders',
    side: 'top',
    align: 'start',
    title: 'Above, at the start',
    description: 'side top, align start.',
  },
  {
    id: 'bottom',
    target: '#tour-placement-orders',
    side: 'bottom',
    align: 'end',
    title: 'Below, at the end',
    description: 'side bottom, align end.',
  },
  {
    id: 'inline-start',
    target: '#tour-placement-orders',
    side: 'inline-start',
    align: 'center',
    title: 'Before the target',
    description: 'side inline-start, align center. The side follows the writing direction.',
  },
  {
    id: 'inline-end',
    target: '#tour-placement-orders',
    side: 'inline-end',
    align: 'start',
    title: 'After the target',
    description: 'side inline-end, align start. The side follows the writing direction.',
  },
  {
    id: 'left',
    target: '#tour-placement-orders',
    side: 'left',
    align: 'end',
    title: 'On the physical left',
    description: 'side left, align end. The side ignores the writing direction.',
  },
  {
    id: 'right',
    target: '#tour-placement-orders',
    side: 'right',
    align: 'center',
    title: 'On the physical right',
    description: 'side right, align center. The side ignores the writing direction.',
  },
  {
    id: 'default',
    target: '#tour-placement-orders',
    title: 'The tour decides',
    description: 'The step names no side and no align, so the side and align of the tour apply.',
  },
];

export default function TourPlacement() {
  const [open, setOpen] = useState(false);

  return (
    <Inline align="center" gap={3} justify="center">
      <Button id="tour-placement-orders" tone="secondary" variant="outline">
        Open orders
      </Button>
      <Button onClick={() => setOpen(true)}>Start tour</Button>
      <Tour align="start" open={open} onOpenChange={setOpen} side="bottom" steps={STEPS} />
    </Inline>
  );
}
