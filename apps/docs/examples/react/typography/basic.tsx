import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function TypographyBasic() {
  return (
    <Stack gap={2}>
      <Heading level={2}>Weekly fulfillment report</Heading>
      <Text render={(props) => <p {...props} />} tone="muted" wrap="pretty">
        Northwind shipped 1,284 orders between March 2 and March 8, 96% of them on the promised
        date.
      </Text>
    </Stack>
  );
}
