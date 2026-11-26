import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperContent() {
  return (
    <Stepper defaultStep={2} messages={{ label: 'Quarter close' }}>
      <StepperList>
        <StepperStep
          complete
          description="Signed 3 April"
          label="Intercompany reconciliation and eliminations"
        />
        <StepperStep complete label="Accruals" />
        <StepperStep description="14 open items" label="Foreign currency revaluation" />
        <StepperStep label="Tax" />
        <StepperStep description="Due 21 April" label="Consolidation and group reporting" />
        <StepperStep label="Sign-off" />
      </StepperList>
    </Stepper>
  );
}
