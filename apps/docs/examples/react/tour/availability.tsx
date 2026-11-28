import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Tour, type TourStep } from '@slotted/react/tour';

export default function TourAvailability() {
  const [open, setOpen] = useState(false);
  const [owner, setOwner] = useState(false);

  const steps: TourStep[] = [
    {
      id: 'orders',
      target: '#tour-availability-orders',
      title: 'Orders',
      description: 'Every order from every channel, newest first.',
    },
    {
      id: 'billing',
      target: '#tour-availability-billing',
      title: 'Invoices and plans',
      description: 'Only owners see billing. Change the plan or download an invoice here.',
      when: () => owner,
    },
    {
      id: 'team',
      target: '#tour-availability-team',
      title: 'Team',
      description: 'Invite colleagues and set what each of them can do.',
    },
  ];

  return (
    <Stack gap={4}>
      <Switch checked={owner} labelPlacement="start" onCheckedChange={setOwner}>
        Signed in as the account owner
      </Switch>
      <Inline gap={3}>
        <Button id="tour-availability-orders" tone="secondary" variant="outline">
          Orders
        </Button>
        <Button id="tour-availability-billing" tone="secondary" variant="outline">
          Billing
        </Button>
        <Button id="tour-availability-team" tone="secondary" variant="outline">
          Team
        </Button>
      </Inline>
      <Inline gap={3}>
        <Button onClick={() => setOpen(true)}>Start tour</Button>
      </Inline>
      <Tour open={open} onOpenChange={setOpen} steps={steps} />
    </Stack>
  );
}
