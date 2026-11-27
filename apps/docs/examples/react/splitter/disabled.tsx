import type { CSSProperties } from 'react';

import { Inline } from '@slotted/react/inline';
import { Splitter } from '@slotted/react/splitter';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const FRAME: CSSProperties = { blockSize: '10rem' };
const LIST: CSSProperties = {
  boxSizing: 'border-box',
  flex: 'none',
  inlineSize: 'calc(var(--slotted-splitter-value, 0.3) * 100%)',
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};
const DETAIL: CSSProperties = {
  boxSizing: 'border-box',
  flex: 1,
  minInlineSize: 0,
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};

export default function SplitterDisabled() {
  return (
    <Inline align="stretch" gap={0} style={FRAME}>
      <aside style={LIST}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Price list
          </Heading>
          <Text size="sm" tone="muted">
            Locked while the quarter closes
          </Text>
        </Stack>
      </aside>
      <Splitter aria-label="Resize the price list" defaultValue={0.3} disabled />
      <section style={DETAIL}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Q4 wholesale
          </Heading>
          <Text size="sm" tone="muted">
            214 products, effective Jan 1
          </Text>
        </Stack>
      </section>
    </Inline>
  );
}
