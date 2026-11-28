import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourStep } from '@slotted/react/tour';

const STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Shipments',
    description: 'Follow every order from the pick list to the carrier. Two stops, under a minute.',
    media: (
      <svg aria-hidden="true" height="96" viewBox="0 0 320 96" width="100%">
        <rect fill="currentColor" height="96" opacity="0.08" width="320" />
        <rect fill="currentColor" height="36" opacity="0.35" width="40" x="60" y="48" />
        <rect fill="currentColor" height="56" opacity="0.5" width="40" x="120" y="28" />
        <rect fill="currentColor" height="44" opacity="0.35" width="40" x="180" y="40" />
        <rect fill="currentColor" height="68" opacity="0.65" width="40" x="240" y="16" />
      </svg>
    ),
    messages: { next: 'Start tour', skip: 'Not now' },
  },
  {
    id: 'carrier',
    target: '#tour-centered-carrier',
    title: 'Choose a carrier',
    description: 'Rates update as the parcel weight changes.',
  },
  {
    id: 'label',
    target: '#tour-centered-label',
    title: 'Print the label',
    description: 'The label carries the tracking number and the pick list reference.',
    messages: { done: 'Got it' },
  },
];

export default function TourCentered() {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-centered-carrier" tone="secondary" variant="outline">
          Carrier
        </Button>
        <Button id="tour-centered-label" tone="secondary" variant="outline">
          Print label
        </Button>
      </Inline>
      <Inline gap={3}>
        <Button onClick={() => setOpen(true)}>Start tour</Button>
      </Inline>
      <Tour open={open} onOpenChange={setOpen} steps={STEPS} />
    </Stack>
  );
}
