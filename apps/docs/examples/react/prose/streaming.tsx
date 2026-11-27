import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Prose } from '@slotted/react/prose';
import { Stack } from '@slotted/react/stack';

const UPDATES = [
  { id: 'created', text: 'Order 5120 was created and paid.' },
  { id: 'picked', text: 'The warehouse in Lyon picked all four lines.' },
  { id: 'handed', text: 'Alpine Cargo collected the parcel at 16:20.' },
  { id: 'delivered', text: 'The parcel was delivered and signed for.' },
] as const;

export default function ProseStreaming() {
  const [count, setCount] = useState(1);

  const visible = UPDATES.slice(0, count);
  const done = count === UPDATES.length;

  return (
    <Stack gap={4}>
      <Inline>
        <Button disabled={done} onClick={() => setCount(count + 1)}>
          Append next update
        </Button>
      </Inline>
      <Prose flow="tight">
        {visible.map((update) => (
          <p key={update.id}>{update.text}</p>
        ))}
      </Prose>
    </Stack>
  );
}
