import { Bubble, BubbleContent } from '@slotted/react/message';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

export default function MessageInteractiveExample() {
  const [choice, setChoice] = useState('No reply chosen yet.');

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        {choice}
      </Text>
      <Inline gap={2}>
        <Bubble variant="outline" tone="accent">
          <BubbleContent
            render={(props) => (
              <button
                type="button"
                {...props}
                onClick={() => {
                  setChoice('Chosen: resend both payouts now.');
                }}
              />
            )}
          >
            Resend both payouts now
          </BubbleContent>
        </Bubble>
        <Bubble variant="outline" tone="accent">
          <BubbleContent
            render={(props) => (
              <button
                type="button"
                {...props}
                onClick={() => {
                  setChoice('Chosen: wait for the bank statement.');
                }}
              />
            )}
          >
            Wait for the statement
          </BubbleContent>
        </Bubble>
      </Inline>
      <Bubble>
        <BubbleContent render={(props) => <a href="#payout-7731" {...props} />}>
          Open payout 7731
        </BubbleContent>
      </Bubble>
    </Stack>
  );
}
