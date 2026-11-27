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
  inlineSize: 'calc(var(--slotted-splitter-value, 0.5) * 100%)',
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

export default function SplitterSnapPoints() {
  const [released, setReleased] = useState(0.5);

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Released at {Math.round(released * 100)}%, stops at 25%, 50% and 75%
      </Text>
      <Inline align="stretch" gap={0} style={FRAME}>
        <aside style={LIST}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Carriers
            </Heading>
            <Text size="sm" tone="muted">
              Northwind Freight, Harbor Line
            </Text>
          </Stack>
        </aside>
        <Splitter
          aria-label="Resize the carrier list"
          defaultValue={0.5}
          onResizeEnd={(next) => setReleased(next)}
          snapPoints={[0.25, 0.5, 0.75]}
        />
        <section style={DETAIL}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Pickup windows
            </Heading>
            <Text size="sm" tone="muted">
              6 booked today, 2 open
            </Text>
          </Stack>
        </section>
      </Inline>
    </Stack>
  );
}
