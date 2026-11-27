import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function IconSizesExample() {
  return (
    <Stack gap={3}>
      <Inline align="center" gap={3}>
        <Icon size="text">
          <Glyph name="bell" />
        </Icon>
        <Text size="sm">text</Text>
      </Inline>
      <Inline align="center" gap={3}>
        <Icon size="sm">
          <Glyph name="bell" />
        </Icon>
        <Text size="sm">sm</Text>
      </Inline>
      <Inline align="center" gap={3}>
        <Icon size="md">
          <Glyph name="bell" />
        </Icon>
        <Text size="sm">md (default)</Text>
      </Inline>
      <Inline align="center" gap={3}>
        <Icon size="lg">
          <Glyph name="bell" />
        </Icon>
        <Text size="sm">lg</Text>
      </Inline>
    </Stack>
  );
}
