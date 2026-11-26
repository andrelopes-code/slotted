import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperMessages() {
  return (
    <Stepper
      defaultStep={1}
      linear
      messages={{
        complete: 'done',
        current: 'in progress',
        label: 'Warehouse transfer',
        position: 'Stage {index} of {count}',
        unavailable: 'locked',
      }}
    >
      <StepperList>
        <StepperStep complete label="Pick list" />
        <StepperStep label="Loading" />
        <StepperStep label="Transit" />
        <StepperStep label="Receiving" />
      </StepperList>
    </Stepper>
  );
}
