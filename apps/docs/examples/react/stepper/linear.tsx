import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperLinear() {
  return (
    <Stepper defaultStep={1} linear messages={{ label: 'Month-end close' }}>
      <StepperList>
        <StepperStep complete label="Reconcile banks" />
        <StepperStep complete label="Post accruals" />
        <StepperStep label="Review variances" />
        <StepperStep label="Approve" />
        <StepperStep label="Publish" />
      </StepperList>
    </Stepper>
  );
}
