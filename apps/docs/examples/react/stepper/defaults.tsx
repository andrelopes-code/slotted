import { Stack } from '@slotted/react/stack';
import { Stepper, StepperDefaultsProvider, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperDefaults() {
  return (
    <StepperDefaultsProvider labelPlacement="bottom" linear>
      <Stack gap={8}>
        <Stepper defaultStep={1} messages={{ label: 'Payroll run' }}>
          <StepperList>
            <StepperStep complete label="Hours" />
            <StepperStep label="Deductions" />
            <StepperStep label="Approval" />
            <StepperStep label="Payment" />
          </StepperList>
        </Stepper>
        <Stepper defaultStep={1} labelPlacement="end" messages={{ label: 'Bonus run' }}>
          <StepperList>
            <StepperStep complete label="Targets" />
            <StepperStep label="Approval" />
            <StepperStep label="Payment" />
          </StepperList>
        </Stepper>
      </Stack>
    </StepperDefaultsProvider>
  );
}
