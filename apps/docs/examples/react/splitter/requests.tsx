import type { CSSProperties } from 'react';
import { useState } from 'react';

import { Inline } from '@slotted/react/inline';
import { Splitter, type SplitterValueRequest } from '@slotted/react/splitter';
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

export default function SplitterRequests() {
  const [last, setLast] = useState('none');

  function handleValueChange(value: number, request: SplitterValueRequest) {
    setLast(`${request.reason} to ${Math.round(value * 100)}%${value > 0.5 ? ', refused' : ''}`);
    if (value > 0.5) request.cancel();
  }

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Last request: {last}
      </Text>
      <Inline align="stretch" gap={0} style={FRAME}>
        <aside style={LIST}>
          <Stack gap={1}>
            <Heading level={2} size="md">
              Open orders
            </Heading>
            <Text size="sm" tone="muted">
              Capped at half of the container
            </Text>
          </Stack>
        </aside>
        <Splitter
          aria-label="Resize the order list"
          defaultValue={0.3}
          onValueChange={handleValueChange}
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
