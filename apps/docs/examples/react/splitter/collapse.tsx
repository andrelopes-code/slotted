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

export default function SplitterCollapse() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Order list {collapsed ? 'collapsed' : 'expanded'}, press Enter on the bar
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
          collapsed={collapsed}
          collapsedValue={0.05}
          collapsible
          defaultValue={0.3}
          onCollapsedChange={(next) => setCollapsed(next)}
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
