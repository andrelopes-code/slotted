import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Tour, type TourStep } from '@slotted/react/tour';
import { Text } from '@slotted/react/typography';

const STEPS: TourStep[] = [
  {
    id: 'search',
    target: '#tour-controlled-search',
    title: 'Find any order',
    description: 'Search by order number, customer or tracking number.',
  },
  {
    id: 'filters',
    target: '#tour-controlled-filters',
    title: 'Turn the filter on',
    description: 'Next stays here until the filter is on.',
    interactive: true,
  },
  {
    id: 'export',
    target: '#tour-controlled-export',
    title: 'Export what you see',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

export default function TourControlled() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<string | null>('search');
  const [filtered, setFiltered] = useState(false);
  const [outcome, setOutcome] = useState('none yet');

  function handleStart() {
    setStep('search');
    setOpen(true);
  }

  return (
    <Stack gap={4}>
      <Inline align="center" gap={3}>
        <Button id="tour-controlled-search" tone="secondary" variant="outline">
          Search
        </Button>
        <div id="tour-controlled-filters">
          <Switch checked={filtered} onCheckedChange={setFiltered}>
            Open orders only
          </Switch>
        </div>
        <Button id="tour-controlled-export" tone="secondary" variant="outline">
          Export
        </Button>
      </Inline>
      <Inline gap={3}>
        <Button onClick={handleStart}>Start tour</Button>
      </Inline>
      <Stack gap={1}>
        <Text size="sm">Current step: {step ?? 'none'}</Text>
        <Text size="sm">Last outcome: {outcome}</Text>
      </Stack>
      <Tour
        onOpenChange={(next, request) => {
          setOpen(next);
          if (!next) setOutcome(request.outcome ?? 'none');
        }}
        onStepChange={(next, request) => {
          if (step === 'filters' && next === 'export' && !filtered) request.cancel();
          else setStep(next);
        }}
        open={open}
        step={step}
        steps={STEPS}
      />
    </Stack>
  );
}
