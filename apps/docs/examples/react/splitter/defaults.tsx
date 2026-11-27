import type { CSSProperties } from 'react';

import { Inline } from '@slotted/react/inline';
import { Splitter, SplitterDefaultsProvider } from '@slotted/react/splitter';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const FRAME: CSSProperties = { blockSize: '6rem' };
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

export default function SplitterDefaultsExample() {
  return (
    <SplitterDefaultsProvider min="200px">
      <Stack gap={4}>
        <Inline align="stretch" gap={0} style={FRAME}>
          <aside style={LIST}>
            <Stack gap={1}>
              <Heading level={2} size="md">
                Inbound
              </Heading>
              <Text size="sm" tone="muted">
                Floor from the provider: 200px
              </Text>
            </Stack>
          </aside>
          <Splitter aria-label="Resize the inbound list" defaultValue={0.5} />
          <section style={DETAIL}>
            <Stack gap={1}>
              <Heading level={2} size="md">
                Receiving dock 3
              </Heading>
              <Text size="sm" tone="muted">
                4 pallets expected before noon
              </Text>
            </Stack>
          </section>
        </Inline>
        <Inline align="stretch" gap={0} style={FRAME}>
          <aside style={LIST}>
            <Stack gap={1}>
              <Heading level={2} size="md">
                Outbound
              </Heading>
              <Text size="sm" tone="muted">
                Its own floor: 5%
              </Text>
            </Stack>
          </aside>
          <Splitter aria-label="Resize the outbound list" defaultValue={0.5} min={0.05} />
          <section style={DETAIL}>
            <Stack gap={1}>
              <Heading level={2} size="md">
                Shipping dock 1
              </Heading>
              <Text size="sm" tone="muted">
                9 parcels staged
              </Text>
            </Stack>
          </section>
        </Inline>
      </Stack>
    </SplitterDefaultsProvider>
  );
}
