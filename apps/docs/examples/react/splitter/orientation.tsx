import type { CSSProperties } from 'react';

import { Inline } from '@slotted/react/inline';
import { Splitter } from '@slotted/react/splitter';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const FRAME: CSSProperties = { blockSize: '16rem' };
const LIST: CSSProperties = {
  boxSizing: 'border-box',
  flex: 'none',
  inlineSize: 'calc(var(--slotted-splitter-value, 0.3) * 100%)',
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};
const COLUMN: CSSProperties = { flex: 1, minInlineSize: 0 };
const TOP: CSSProperties = {
  boxSizing: 'border-box',
  flex: 'none',
  blockSize: 'calc(var(--slotted-splitter-value, 0.5) * 100%)',
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};
const BOTTOM: CSSProperties = {
  boxSizing: 'border-box',
  flex: 1,
  minBlockSize: 0,
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};

export default function SplitterOrientationExample() {
  return (
    <Inline align="stretch" gap={0} style={FRAME}>
      <aside style={LIST}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Warehouses
          </Heading>
          <Text size="sm" tone="muted">
            Reno, Dallas, Newark
          </Text>
        </Stack>
      </aside>
      <Splitter aria-label="Resize the warehouse list" defaultValue={0.3} orientation="vertical" />
      <Stack gap={0} style={COLUMN}>
        <section style={TOP}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Pick queue
            </Heading>
            <Text size="sm" tone="muted">
              18 orders, oldest 40 minutes
            </Text>
          </Stack>
        </section>
        <Splitter aria-label="Resize the pick queue" defaultValue={0.5} orientation="horizontal" />
        <section style={BOTTOM}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Packing
            </Heading>
            <Text size="sm" tone="muted">
              7 orders at the stations
            </Text>
          </Stack>
        </section>
      </Stack>
    </Inline>
  );
}
