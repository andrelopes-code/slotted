import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyScale() {
  return (
    <Stack gap={2}>
      <Text size="xs">Updated 4 minutes ago</Text>
      <Text size="sm">Dock 4, inbound</Text>
      <Text size="md">Order 48213 shipped</Text>
      <Text size="lg">Carrier: Maersk Line</Text>
      <Text size="xl">Inventory: 12,480 units</Text>
      <Text size="2xl">Revenue: $84,210</Text>
      <Text size="3xl">Backlog: 37 orders</Text>
    </Stack>
  );
}
