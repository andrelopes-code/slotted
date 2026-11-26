import { Button } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Stack } from '@slotted/react/stack';

export default function ButtonGroupSizes() {
  return (
    <Stack gap={3}>
      <ButtonGroup aria-label="Small" size="sm" tone="secondary" variant="outline">
        <Button>Edit</Button>
        <Button>Copy</Button>
        <Button>Archive</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Medium" size="md" tone="secondary" variant="outline">
        <Button>Edit</Button>
        <Button>Copy</Button>
        <Button>Archive</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Large" size="lg" tone="secondary" variant="outline">
        <Button>Edit</Button>
        <Button>Copy</Button>
        <Button>Archive</Button>
      </ButtonGroup>
    </Stack>
  );
}
