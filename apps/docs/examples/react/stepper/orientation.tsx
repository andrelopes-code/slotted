import { Stack } from '@slotted/react/stack';
import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperOrientation() {
  return (
    <Stack gap={8}>
      <Stepper defaultStep={1} messages={{ label: 'Fulfillment' }} orientation="horizontal">
        <StepperList>
          <StepperStep complete label="Order intake" />
          <StepperStep label="Picking" />
          <StepperStep label="Packing" />
          <StepperStep label="Dispatch" />
        </StepperList>
      </Stepper>
      <Stepper defaultStep={2} messages={{ label: 'Return' }} orientation="vertical">
        <StepperList>
          <StepperStep complete label="Request received" />
          <StepperStep complete label="Item inspected" />
          <StepperStep label="Refund issued" />
        </StepperList>
      </Stepper>
    </Stack>
  );
}
