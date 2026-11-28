import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  Bubble,
  BubbleCaret,
  BubbleContent,
  BubbleStream,
  BubbleTyping,
  Message,
  MessageBody,
} from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';
import { useEffect, useState } from 'react';

const ARRIVALS = [
  'Payout 7731',
  'Payout 7731 was returned by the bank',
  'Payout 7731 was returned by the bank with error R03, which means that no account matches',
  'Payout 7731 was returned by the bank with error R03, which means that no account matches the IBAN on file. Send the new IBAN to finance to resubmit the payout.',
];

export default function MessageStreamingExample() {
  const [received, setReceived] = useState(1);

  useEffect(() => {
    if (received >= ARRIVALS.length) return;

    const timer = setTimeout(() => {
      setReceived(received + 1);
    }, 900);

    return () => {
      clearTimeout(timer);
    };
  }, [received]);

  const done = received >= ARRIVALS.length;

  function handleReplay() {
    setReceived(1);
  }

  return (
    <Stack gap={4}>
      <Message>
        <MessageBody>
          <Bubble>
            <BubbleContent>
              <BubbleTyping aria-label="Marta is typing" />
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Message status={done ? undefined : 'streaming'}>
        <MessageBody>
          <Bubble>
            <BubbleContent>
              <BubbleStream text={ARRIVALS[received - 1] ?? ''} />
              {done ? null : <BubbleCaret />}
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Inline>
        <Button variant="outline" size="sm" onClick={handleReplay}>
          Replay
        </Button>
      </Inline>
    </Stack>
  );
}
