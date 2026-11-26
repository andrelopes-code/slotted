import { Stack } from '@slotted/react/stack';
import { Stepper, StepperList, StepperStep } from '@slotted/react/stepper';

export default function StepperNavigation() {
  return (
    <Stack gap={8}>
      <Stepper defaultStep={1} messages={{ label: 'Quote, button' }} navigation="button">
        <StepperList>
          <StepperStep complete label="Quote" />
          <StepperStep label="Order" />
          <StepperStep label="Invoice" />
        </StepperList>
      </Stepper>
      <Stepper defaultStep={1} messages={{ label: 'Checkout, link' }} navigation="link">
        <StepperList>
          <StepperStep complete href="#cart" label="Cart" />
          <StepperStep href="#shipping" label="Shipping" />
          <StepperStep href="#payment" label="Payment" />
        </StepperList>
      </Stepper>
      <Stepper defaultStep={2} messages={{ label: 'Shipment, none' }} navigation="none">
        <StepperList>
          <StepperStep complete label="Order placed" />
          <StepperStep complete label="Packed" />
          <StepperStep label="Shipped" />
          <StepperStep label="Delivered" />
        </StepperList>
      </Stepper>
    </Stack>
  );
}
