import { Button } from '@slotted/react/button';
import { ButtonGroup, ButtonGroupSeparator } from '@slotted/react/button-group';

export default function ButtonGroupRuns() {
  return (
    <ButtonGroup aria-label="Purchase order">
      <ButtonGroup aria-label="Edit" tone="secondary" variant="outline">
        <Button>Duplicate</Button>
        <Button>Archive</Button>
      </ButtonGroup>
      <ButtonGroupSeparator decorative />
      <ButtonGroup aria-label="Destructive" tone="danger" variant="outline">
        <Button>Cancel order</Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}
