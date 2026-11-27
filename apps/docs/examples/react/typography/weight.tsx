import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyWeight() {
  return (
    <Stack gap={2}>
      <Text weight="regular">PO-3317 from Hanseatic Supply</Text>
      <Text weight="medium">PO-3318 from Baltic Freight</Text>
      <Text weight="semibold">PO-3319 from Nordic Packaging</Text>
    </Stack>
  );
}
