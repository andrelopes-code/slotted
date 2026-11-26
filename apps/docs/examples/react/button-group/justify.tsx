import { Button } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ButtonGroupJustify() {
  return (
    <Stack gap={2}>
      <Text size="sm" tone="muted">
        start
      </Text>
      <ButtonGroup aria-label="Start" justify="start" tone="secondary" variant="outline">
        <Button>Discard</Button>
        <Button>Save draft</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        center
      </Text>
      <ButtonGroup aria-label="Center" justify="center" tone="secondary" variant="outline">
        <Button>Discard</Button>
        <Button>Save draft</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        end
      </Text>
      <ButtonGroup aria-label="End" justify="end" tone="secondary" variant="outline">
        <Button>Discard</Button>
        <Button>Save draft</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        between
      </Text>
      <ButtonGroup aria-label="Between" justify="between" tone="secondary" variant="outline">
        <Button>Discard</Button>
        <Button>Save draft</Button>
        <Button>Submit</Button>
      </ButtonGroup>
    </Stack>
  );
}
