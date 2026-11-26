import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  Stepper,
  StepperList,
  StepperPanel,
  StepperStep,
  useStepper,
} from '@slotted/react/stepper';
import { Text } from '@slotted/react/typography';

export default function StepperPanels() {
  return (
    <Stepper autoComplete messages={{ label: 'New purchase order' }} orientation="vertical">
      <StepperList>
        <StepperStep label="Supplier">
          <StepperPanel>
            <Text size="sm">Harbor Freight Supply, net 30, euro invoicing.</Text>
          </StepperPanel>
        </StepperStep>
        <StepperStep label="Delivery">
          <StepperPanel>
            <Text size="sm">Rotterdam hub, dock 4, window 08:00 to 12:00.</Text>
          </StepperPanel>
        </StepperStep>
        <StepperStep label="Confirmation">
          <StepperPanel>
            <Text size="sm">120 pallets, 18,400 EUR. The order goes out when you confirm.</Text>
          </StepperPanel>
        </StepperStep>
      </StepperList>
      <Actions />
    </Stepper>
  );
}

function Actions() {
  const stepper = useStepper();

  return (
    <Inline gap={2}>
      <Button
        disabled={!stepper.canGoPrevious}
        onClick={() => stepper.previous()}
        variant="outline"
      >
        Back
      </Button>
      <Button disabled={!stepper.canGoNext} onClick={() => stepper.next()}>
        Continue
      </Button>
    </Inline>
  );
}
