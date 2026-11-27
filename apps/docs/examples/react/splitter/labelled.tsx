import type { CSSProperties } from 'react';
import { useRef } from 'react';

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

export default function SplitterLabelled() {
  const region = useRef<HTMLElement>(null);

  return (
    <Inline align="stretch" gap={0} style={FRAME}>
      <aside ref={region} style={LIST}>
        <Stack gap={1}>
          <Heading id="receivables-heading" level={2} size="md">
            Accounts receivable
          </Heading>
          <Text size="sm" tone="muted">
            14 overdue, 32 due in 7 days
          </Text>
        </Stack>
      </aside>
      <Splitter aria-labelledby="receivables-heading" defaultValue={0.3} for={region} />
      <section style={DETAIL}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Invoice INV-2291
          </Heading>
          <Text size="sm" tone="muted">
            Harbor Outfitters, due Dec 12
          </Text>
        </Stack>
      </section>
    </Inline>
  );
}
