import { Stack } from '@slotted/react/stack';
import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperPlacement() {
  return (
    <Stack gap={8}>
      <Stepper
        defaultStep={2}
        labelPlacement="end"
        messages={{ label: 'Purchase, label at the end' }}
      >
        <StepperList>
          <StepperStep complete label="Requisition" />
          <StepperStep complete label="Approval" />
          <StepperStep label="Purchase order" />
          <StepperStep label="Goods receipt" />
          <StepperStep label="Payment" />
        </StepperList>
      </Stepper>
      <Stepper
        defaultStep={2}
        labelPlacement="bottom"
        messages={{ label: 'Purchase, label at the bottom' }}
      >
        <StepperList>
          <StepperStep complete label="Requisition" />
          <StepperStep complete label="Approval" />
          <StepperStep label="Purchase order" />
          <StepperStep label="Goods receipt" />
          <StepperStep label="Payment" />
        </StepperList>
      </Stepper>
    </Stack>
  );
}
