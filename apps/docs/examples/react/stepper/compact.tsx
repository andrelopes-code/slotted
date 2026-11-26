import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperCompact() {
  return (
    <Stepper defaultStep={2} messages={{ label: 'Inbound shipment' }} orientation="horizontal">
      <StepperList>
        <StepperStep complete label="Booked" />
        <StepperStep complete label="Departed" />
        <StepperStep label="Customs" />
        <StepperStep label="Unloading" />
        <StepperStep label="Put away" />
      </StepperList>
    </Stepper>
  );
}
