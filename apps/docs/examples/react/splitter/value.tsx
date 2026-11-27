import type { CSSProperties } from 'react';
import { useState } from 'react';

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

export default function SplitterValue() {
  const [value, setValue] = useState(0.3);
  const [settled, setSettled] = useState(0.3);

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Moving at {Math.round(value * 100)}%, last released at {Math.round(settled * 100)}%
      </Text>
      <Inline align="stretch" gap={0} style={FRAME}>
        <aside style={LIST}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Open orders
            </Heading>
            <Text size="sm" tone="muted">
              42 waiting to ship
            </Text>
          </Stack>
        </aside>
        <Splitter
          aria-label="Resize the order list"
          onResizeEnd={(next) => setSettled(next)}
          onValueChange={(next) => setValue(next)}
          value={value}
        />
        <section style={DETAIL}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              NW-10482
            </Heading>
            <Text size="sm" tone="muted">
              Harbor Outfitters, 3 lines, ships Friday
            </Text>
          </Stack>
        </section>
      </Inline>
    </Stack>
  );
}
