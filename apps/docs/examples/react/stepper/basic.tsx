import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperBasic() {
  return (
    <Stepper defaultStep={1} messages={{ label: 'Checkout' }}>
      <StepperList>
        <StepperStep complete label="Cart" />
        <StepperStep label="Address" />
        <StepperStep label="Payment" />
        <StepperStep label="Review" />
      </StepperList>
    </Stepper>
  );
}
