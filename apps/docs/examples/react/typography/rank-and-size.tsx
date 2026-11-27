import { Stack } from '@slotted/react/stack';
import { Heading } from '@slotted/react/typography';

export default function TypographyRankAndSize() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Heading level={2} size="xs" tone="muted" transform="uppercase" weight="medium">
          Fulfillment
        </Heading>
        <Heading level={2} size="3xl">
          Outbound orders
        </Heading>
      </Stack>
      <Heading level={2} size="md">
        Payment method
      </Heading>
    </Stack>
  );
}
