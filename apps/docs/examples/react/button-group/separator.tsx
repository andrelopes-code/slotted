import { Button } from '@slotted/react/button';
import { ButtonGroup, ButtonGroupSeparator } from '@slotted/react/button-group';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';

export default function ButtonGroupSeparatorExample() {
  return (
    <Stack gap={4}>
      <ButtonGroup aria-label="Invoice" tone="secondary" variant="outline">
        <Button>Send</Button>
        <Button>Duplicate</Button>
        <ButtonGroupSeparator />
        <Button>Void</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Layout" tone="secondary" variant="outline">
        <Button>List</Button>
        <ButtonGroupSeparator decorative />
        <Button>Board</Button>
      </ButtonGroup>
      <Inline>
        <ButtonGroup
          aria-label="Shipment"
          orientation="vertical"
          tone="secondary"
          variant="outline"
        >
          <Button>Track</Button>
          <ButtonGroupSeparator />
          <Button>Cancel</Button>
        </ButtonGroup>
      </Inline>
    </Stack>
  );
}
