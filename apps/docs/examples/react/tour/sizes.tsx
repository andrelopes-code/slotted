import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Tour, type TourLayout, type TourSize, type TourStep } from '@slotted/react/tour';

interface Choice {
  label: string;
  layout: TourLayout;
  size: TourSize;
}

const CHOICES: Choice[] = [
  { label: 'Small', layout: 'auto', size: 'sm' },
  { label: 'Medium', layout: 'auto', size: 'md' },
  { label: 'Large', layout: 'auto', size: 'lg' },
  { label: 'Compact layout', layout: 'compact', size: 'md' },
];

const STEPS: TourStep[] = [
  {
    id: 'stock',
    target: '#tour-sizes-stock',
    side: 'inline-end',
    title: 'Stock level',
    description: 'Units on hand across the Rotterdam and Antwerp warehouses.',
  },
  {
    id: 'reorder',
    target: '#tour-sizes-stock',
    side: 'inline-end',
    title: 'Reorder point',
    description: 'A product below its reorder point appears in the purchasing queue.',
  },
];

export default function TourSizes() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice>(CHOICES[1] as Choice);

  function handleStart(next: Choice) {
    setChoice(next);
    setOpen(true);
  }

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <Button id="tour-sizes-stock" tone="secondary" variant="outline">
          Stock level
        </Button>
      </Inline>
      <Inline gap={3}>
        {CHOICES.map((item) => (
          <Button key={item.label} onClick={() => handleStart(item)}>
            {item.label}
          </Button>
        ))}
      </Inline>
      <Tour
        layout={choice.layout}
        open={open}
        onOpenChange={setOpen}
        size={choice.size}
        steps={STEPS}
      />
    </Stack>
  );
}
