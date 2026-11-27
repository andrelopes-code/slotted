import { CodeBlock } from '@slotted/react/code-block';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const SOURCE = `export const carriers = [
  { id: 'atlas-freight', mode: 'ltl', cutoff: '16:00' },
  { id: 'harbor-parcel', mode: 'parcel', cutoff: '17:30' },
  { id: 'summit-express', mode: 'air', cutoff: '14:15' },
  { id: 'ridge-lines', mode: 'ltl', cutoff: '15:45' },
  { id: 'cascade-post', mode: 'parcel', cutoff: '18:00' },
  { id: 'delta-cargo', mode: 'ocean', cutoff: '12:00' },
  { id: 'prairie-haul', mode: 'ltl', cutoff: '16:30' },
  { id: 'coastal-ship', mode: 'ocean', cutoff: '11:00' },
];`;

export default function CodeBlockCollapse() {
  const [revealed, setRevealed] = useState(false);
  const [reason, setReason] = useState('none');

  return (
    <Stack gap={3}>
      <CodeBlock
        code={SOURCE}
        collapseAfter={6}
        language="ts"
        onRevealedChange={(value, request) => {
          setRevealed(value);
          setReason(request.reason);
        }}
        revealed={revealed}
        title="carriers.ts"
      />
      <Text size="sm" tone="muted">
        Revealed: {revealed ? 'yes' : 'no'}. Last change: {reason}.
      </Text>
    </Stack>
  );
}
