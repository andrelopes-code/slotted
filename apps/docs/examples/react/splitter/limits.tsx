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
  inlineSize: 'calc(var(--slotted-splitter-value, 0.4) * 100%)',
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

export default function SplitterLimits() {
  const [value, setValue] = useState(0.4);

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Reported {Math.round(value * 100)}%, never below 200px or above 60%
      </Text>
      <Inline align="stretch" gap={0} style={FRAME}>
        <aside style={LIST}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Navigation
            </Heading>
            <Text size="sm" tone="muted">
              Orders, stock, returns
            </Text>
          </Stack>
        </aside>
        <Splitter
          aria-label="Resize the navigation"
          max={0.6}
          min="200px"
          onValueChange={(next) => setValue(next)}
          value={value}
        />
        <section style={DETAIL}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Stock levels
            </Heading>
            <Text size="sm" tone="muted">
              1,284 SKUs across 3 warehouses
            </Text>
          </Stack>
        </section>
      </Inline>
    </Stack>
  );
}
