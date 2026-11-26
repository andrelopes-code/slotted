import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Rating } from '@slotted/react/rating';
import type { RatingChangeRequest } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function RatingControlled() {
  const [value, setValue] = useState<number | null>(3);
  const [reason, setReason] = useState('none');

  const summary = `Value ${value ?? 'empty'}, last request ${reason}.`;

  function handleValueChange(next: number | null, request: RatingChangeRequest) {
    setValue(next);
    setReason(request.reason);
  }

  return (
    <Stack gap={4}>
      <Rating aria-label="Supplier rating" onValueChange={handleValueChange} value={value} />
      <Text size="sm" tone="muted">
        {summary}
      </Text>
      <Inline>
        <Button onClick={() => setValue(null)} size="sm" tone="secondary" variant="outline">
          Reset
        </Button>
      </Inline>
    </Stack>
  );
}
