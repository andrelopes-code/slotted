import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Tour, type TourStep } from '@slotted/react/tour';

const OPTIONS = [
  { key: 'spotlight', label: 'Spotlight on the target' },
  { key: 'arrow', label: 'Arrow toward the target' },
  { key: 'modal', label: 'Page inert behind the card' },
  { key: 'autoFocus', label: 'Focus the card on open' },
  { key: 'closeOnEscape', label: 'Escape closes the tour' },
  { key: 'closeOnOutsidePress', label: 'A press outside closes it' },
  { key: 'keyboardNavigation', label: 'Arrow keys go on and back' },
] as const;

type OptionKey = (typeof OPTIONS)[number]['key'];

const INITIAL: Record<OptionKey, boolean> = {
  spotlight: true,
  arrow: true,
  modal: true,
  autoFocus: true,
  closeOnEscape: true,
  closeOnOutsidePress: false,
  keyboardNavigation: true,
};

const STEPS: TourStep[] = [
  {
    id: 'filters',
    target: '#tour-options-filters',
    title: 'Filters',
    description: 'Narrow the order list by status or carrier.',
  },
  {
    id: 'share',
    target: '#tour-options-share',
    title: 'Share',
    description: 'Send the current view to a colleague.',
  },
  {
    id: 'export',
    target: '#tour-options-export',
    title: 'Export',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

export default function TourOptions() {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState(INITIAL);

  return (
    <Stack gap={4}>
      <Stack gap={3}>
        {OPTIONS.map((option) => (
          <Switch
            key={option.key}
            checked={options[option.key]}
            labelPlacement="start"
            onCheckedChange={(checked) => setOptions({ ...options, [option.key]: checked })}
          >
            {option.label}
          </Switch>
        ))}
      </Stack>
      <Inline gap={3}>
        <Button id="tour-options-filters" tone="secondary" variant="outline">
          Filters
        </Button>
        <Button id="tour-options-share" tone="secondary" variant="outline">
          Share
        </Button>
        <Button id="tour-options-export" tone="secondary" variant="outline">
          Export
        </Button>
      </Inline>
      <Inline gap={3}>
        <Button onClick={() => setOpen(true)}>Start tour</Button>
      </Inline>
      <Tour {...options} open={open} onOpenChange={setOpen} steps={STEPS} />
    </Stack>
  );
}
