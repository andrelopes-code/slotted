import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SegmentedControlForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get('shipping')));
  };

  return (
    <form onSubmit={submit}>
      <Stack gap={4}>
        <SegmentedControl aria-label="Shipping method" defaultValue="standard" name="shipping">
          <Segment value="standard">Standard</Segment>
          <Segment value="express">Express</Segment>
          <Segment value="overnight">Overnight</Segment>
        </SegmentedControl>
        <Inline gap={3} align="center">
          <Button type="submit">Place order</Button>
          {submitted && (
            <Text size="sm" tone="muted">
              Submitted shipping={submitted}
            </Text>
          )}
        </Inline>
      </Stack>
    </form>
  );
}
