import { useState } from 'react';

import { Stack } from '@slotted/react/stack';
import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';
import type { StepperChangeRequest } from '@slotted/react/stepper';
import { Switch } from '@slotted/react/switch';
import { Text } from '@slotted/react/typography';

export default function StepperControlled() {
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  function handleStepChange(next: number, request: StepperChangeRequest) {
    if (next > step && !confirmed) {
      request.cancel();
      return;
    }

    setStep(next);
  }

  return (
    <Stack gap={5}>
      <Switch checked={confirmed} onCheckedChange={setConfirmed}>
        Delivery address confirmed
      </Switch>
      <Stepper messages={{ label: 'Delivery' }} onStepChange={handleStepChange} step={step}>
        <StepperList>
          <StepperStep label="Address" />
          <StepperStep label="Carrier" />
          <StepperStep label="Time slot" />
        </StepperList>
      </Stepper>
      <Text size="sm" tone="muted">
        {confirmed
          ? 'Forward moves are allowed.'
          : 'Forward moves are refused until the address is confirmed.'}
      </Text>
    </Stack>
  );
}
