import { useState } from 'react';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { TableOfContents } from '@slotted/react/table-of-contents';

type Phase = 'loading' | 'loaded' | 'empty';

const items = [
  { id: 'phase-summary', label: 'Summary' },
  { id: 'phase-lines', label: 'Lines' },
  { id: 'phase-notes', label: 'Notes' },
  { id: 'phase-audit', label: 'Audit trail' },
];

export default function TableOfContentsStates() {
  const [phase, setPhase] = useState<Phase>('loading');

  const handleChange = (next: string) => {
    if (next === 'loading' || next === 'loaded' || next === 'empty') setPhase(next);
  };

  return (
    <Stack gap={4}>
      <SegmentedControl aria-label="Document state" onValueChange={handleChange} value={phase}>
        <Segment value="loading">Loading</Segment>
        <Segment value="loaded">Loaded</Segment>
        <Segment value="empty">Empty</Segment>
      </SegmentedControl>
      <TableOfContents
        defaultValue="phase-lines"
        items={phase === 'loaded' ? items : []}
        label="On this page"
        loading={phase === 'loading'}
      />
    </Stack>
  );
}
