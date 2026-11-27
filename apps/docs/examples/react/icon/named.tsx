import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function IconNamedExample() {
  return (
    <Stack gap={3}>
      <Inline align="center" gap={2}>
        <Icon tone="success">
          <Glyph name="circle-check" />
        </Icon>
        <Text>Invoice NW-2204 paid</Text>
      </Inline>
      <Inline align="center" gap={2}>
        <Text>Invoice NW-2207</Text>
        <Icon label="Payment failed" tone="danger">
          <Glyph name="circle-x" />
        </Icon>
      </Inline>
      <Inline align="center" gap={2}>
        <Text>Invoice NW-2210</Text>
        <Icon aria-label="Awaiting approval" tone="info">
          <Glyph name="clock" />
        </Icon>
      </Inline>
    </Stack>
  );
}
