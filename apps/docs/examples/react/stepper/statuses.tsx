import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperStatuses() {
  return (
    <Stepper defaultStep={2} messages={{ label: 'Supplier onboarding' }} orientation="vertical">
      <StepperList>
        <StepperStep complete description="Verified on 4 March" label="Company profile" />
        <StepperStep
          description="The certificate expired on 28 February"
          invalid
          label="Tax documents"
        />
        <StepperStep description="IBAN and settlement currency" label="Bank details" />
        <StepperStep description="Checking sanctions lists" label="Compliance check" loading />
        <StepperStep description="Closed by procurement" disabled label="Contract" />
        <StepperStep label="Activation" />
      </StepperList>
    </Stepper>
  );
}
