import { Button } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Stack } from '@slotted/react/stack';

export default function ButtonGroupVariants() {
  return (
    <Stack gap={3}>
      <ButtonGroup aria-label="Solid" variant="solid">
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Outline" variant="outline">
        <Button>Open</Button>
        <Button>Paid</Button>
        <Button>Overdue</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ghost" variant="ghost">
        <Button>Copy</Button>
        <Button>Download</Button>
        <Button>Share</Button>
      </ButtonGroup>
    </Stack>
  );
}
