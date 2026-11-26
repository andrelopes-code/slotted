import { Button } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ButtonGroupAlign() {
  return (
    <Stack gap={2}>
      <Text size="sm" tone="muted">
        auto
      </Text>
      <ButtonGroup aria-label="Auto" tone="secondary" variant="outline">
        <Button size="sm">Hold</Button>
        <Button size="lg">Release</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        start
      </Text>
      <ButtonGroup align="start" aria-label="Start" tone="secondary" variant="outline">
        <Button size="sm">Hold</Button>
        <Button size="lg">Release</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        center
      </Text>
      <ButtonGroup align="center" aria-label="Center" tone="secondary" variant="outline">
        <Button size="sm">Hold</Button>
        <Button size="lg">Release</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        end
      </Text>
      <ButtonGroup align="end" aria-label="End" tone="secondary" variant="outline">
        <Button size="sm">Hold</Button>
        <Button size="lg">Release</Button>
      </ButtonGroup>
      <Text size="sm" tone="muted">
        stretch
      </Text>
      <ButtonGroup align="stretch" aria-label="Stretch" tone="secondary" variant="outline">
        <Button size="sm">Hold</Button>
        <Button size="lg">Release</Button>
      </ButtonGroup>
    </Stack>
  );
}
