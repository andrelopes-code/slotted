import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

import type { CSSProperties } from 'react';

const COMPACT = { '--slotted-icon-size': 'var(--slotted-control-icon-size-sm)' } as CSSProperties;

export default function IconContainerSizeExample() {
  return (
    <Stack gap={4}>
      <Inline align="center" gap={3}>
        <Icon>
          <Glyph name="inbox" />
        </Icon>
        <Icon>
          <Glyph name="search" />
        </Icon>
        <Icon size="lg">
          <Glyph name="bell" />
        </Icon>
        <Text size="sm">No container</Text>
      </Inline>
      <div style={COMPACT}>
        <Inline align="center" gap={3}>
          <Icon>
            <Glyph name="inbox" />
          </Icon>
          <Icon>
            <Glyph name="search" />
          </Icon>
          <Icon size="lg">
            <Glyph name="bell" />
          </Icon>
          <Text size="sm">Container sets sm</Text>
        </Inline>
      </div>
    </Stack>
  );
}
