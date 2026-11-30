import { useEffect, useState } from 'react';

import { AspectRatio } from '@slotted/react/aspect-ratio';
import { Button } from '@slotted/react/button';
import {
  Bubble,
  BubbleCaret,
  BubbleContent,
  BubbleStream,
  Message,
  MessageAuthor,
  MessageBody,
  MessageHeader,
} from '@slotted/react/message';
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerJump,
  MessageScrollerViewport,
} from '@slotted/react/message-scroller';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const REPLY =
  'Pallet P-7731 reached the Rotterdam hub at 19:48. The temperature log stayed between -19 and -18 degrees C for the whole trip, so no quality hold is needed.';

const ROWS = [
  {
    id: 'q1',
    own: true,
    author: 'Dana Reyes',
    text: 'Which carrier missed the 17:30 pickup at the Rotterdam dock?',
  },
  {
    id: 'a1',
    own: false,
    author: 'Dispatch assistant',
    text: 'Harbor Freight. Three pallets for order NW-20418 were still on the dock at 17:42.',
  },
  {
    id: 'q2',
    own: true,
    author: 'Dana Reyes',
    text: 'Is the cold-chain pallet part of that group?',
  },
  {
    id: 'a2',
    own: false,
    author: 'Dispatch assistant',
    text: 'Yes. Pallet P-7731 holds frozen goods and left the cold room at 16:55, so it has 90 minutes of margin.',
  },
  { id: 'q3', own: true, author: 'Dana Reyes', text: 'Rebook it on the 19:00 truck.' },
  {
    id: 'a3',
    own: false,
    author: 'Dispatch assistant',
    text: 'Booked on the 19:00 truck under reference BK-5509. The carrier confirmed by email at 18:12.',
  },
  {
    id: 'q4',
    own: true,
    author: 'Dana Reyes',
    text: 'Tell the customer the delivery moves to tomorrow.',
  },
  {
    id: 'a4',
    own: false,
    author: 'Dispatch assistant',
    text: 'Alder Market was notified at 18:15. The new delivery window is 09:00 to 11:00.',
  },
];

export default function MessageScrollerBusyExample() {
  const [length, setLength] = useState<number | null>(null);
  const streaming = length !== null && length < REPLY.length;

  useEffect(() => {
    if (!streaming) return undefined;
    const timer = window.setTimeout(() => setLength((value) => (value ?? 0) + 8), 80);
    return () => window.clearTimeout(timer);
  }, [streaming, length]);

  function handleStream() {
    setLength(8);
  }

  return (
    <Stack gap={3}>
      <Button size="sm" disabled={streaming} onClick={handleStream}>
        Stream a reply
      </Button>

      <Text size="sm" tone="muted">
        aria-busy on the log: {String(streaming)}
      </Text>

      <AspectRatio ratio="square">
        <MessageScroller
          follow
          defaultPosition="end"
          busy={streaming}
          messages={{
            busy: 'The dispatch assistant is replying',
            idle: 'The dispatch assistant finished replying',
            label: 'Dispatch conversation',
          }}
        >
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {ROWS.map((row) => (
                <MessageScrollerItem key={row.id} messageId={row.id} anchor={row.own}>
                  <Message align={row.own ? 'end' : 'start'}>
                    <MessageBody>
                      <MessageHeader>
                        <MessageAuthor>{row.author}</MessageAuthor>
                      </MessageHeader>
                      <Bubble>
                        <BubbleContent>{row.text}</BubbleContent>
                      </Bubble>
                    </MessageBody>
                  </Message>
                </MessageScrollerItem>
              ))}
              {length === null ? null : (
                <MessageScrollerItem messageId="live">
                  <Message status={streaming ? 'streaming' : undefined}>
                    <MessageBody>
                      <MessageHeader>
                        <MessageAuthor>Dispatch assistant</MessageAuthor>
                      </MessageHeader>
                      <Bubble>
                        <BubbleContent>
                          <BubbleStream text={REPLY.slice(0, length)} />
                          {streaming ? <BubbleCaret /> : null}
                        </BubbleContent>
                      </Bubble>
                    </MessageBody>
                  </Message>
                </MessageScrollerItem>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerJump />
        </MessageScroller>
      </AspectRatio>
    </Stack>
  );
}
