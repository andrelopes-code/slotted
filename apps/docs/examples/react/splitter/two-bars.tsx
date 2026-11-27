import type { CSSProperties } from 'react';
import { useRef } from 'react';

import { Inline } from '@slotted/react/inline';
import { Splitter } from '@slotted/react/splitter';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const FRAME: CSSProperties = { blockSize: '10rem' };
const TOC: CSSProperties = {
  boxSizing: 'border-box',
  flex: 'none',
  inlineSize: 'calc(var(--slotted-splitter-value, 0.25) * 100%)',
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};
const BODY: CSSProperties = {
  boxSizing: 'border-box',
  flex: 1,
  minInlineSize: 0,
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};
const NOTES: CSSProperties = {
  boxSizing: 'border-box',
  flex: 'none',
  inlineSize: 'calc((1 - var(--slotted-splitter-value, 0.75)) * 100%)',
  overflow: 'hidden',
  padding: 'var(--slotted-space-4)',
};

export default function SplitterTwoBars() {
  const toc = useRef<HTMLElement>(null);
  const notes = useRef<HTMLElement>(null);

  return (
    <Inline align="stretch" gap={0} style={FRAME}>
      <aside ref={toc} style={TOC}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Contents
          </Heading>
          <Text size="sm" tone="muted">
            Reconciliation, posting
          </Text>
        </Stack>
      </aside>
      <Splitter
        aria-label="Resize the contents"
        defaultValue={0.25}
        for={toc}
        max={0.4}
        min="180px"
      />
      <section style={BODY}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Reconciliation procedure
          </Heading>
          <Text size="sm" tone="muted">
            Match each bank line to an invoice
          </Text>
        </Stack>
      </section>
      <Splitter
        aria-label="Resize the notes"
        defaultValue={0.75}
        for={notes}
        max={0.85}
        min={0.5}
      />
      <aside ref={notes} style={NOTES}>
        <Stack gap={1}>
          <Heading level={2} size="md">
            Notes
          </Heading>
          <Text size="sm" tone="muted">
            Reviewed by Audit on Sep 8
          </Text>
        </Stack>
      </aside>
    </Inline>
  );
}
