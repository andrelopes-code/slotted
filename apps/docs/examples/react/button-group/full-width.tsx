import { Button } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';

export default function ButtonGroupFullWidth() {
  return (
    <ButtonGroup aria-label="Checkout" fullWidth tone="secondary" variant="outline">
      <Button>Pay by card</Button>
      <Button>Bank transfer</Button>
      <Button>Invoice</Button>
    </ButtonGroup>
  );
}
