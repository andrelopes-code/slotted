import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function IconDirectionExample() {
  return (
    <Stack gap={4}>
      <div dir="ltr">
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            Left to right
          </Text>
          <Inline align="center" gap={4}>
            <Inline align="center" gap={2}>
              <Icon directional>
                <Glyph name="arrow-right" />
              </Icon>
              <Text size="sm">Directional</Text>
            </Inline>
            <Inline align="center" gap={2}>
              <Icon>
                <Glyph name="arrow-right" />
              </Icon>
              <Text size="sm">Fixed</Text>
            </Inline>
          </Inline>
        </Stack>
      </div>
      <div dir="rtl">
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            Right to left
          </Text>
          <Inline align="center" gap={4}>
            <Inline align="center" gap={2}>
              <Icon directional>
                <Glyph name="arrow-right" />
              </Icon>
              <Text size="sm">Directional</Text>
            </Inline>
            <Inline align="center" gap={2}>
              <Icon>
                <Glyph name="arrow-right" />
              </Icon>
              <Text size="sm">Fixed</Text>
            </Inline>
          </Inline>
        </Stack>
      </div>
    </Stack>
  );
}
