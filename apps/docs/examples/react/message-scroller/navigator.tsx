import { useRef, useState } from 'react';

import { AspectRatio } from '@slotted/react/aspect-ratio';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  Bubble,
  BubbleContent,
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
import type { MessageScrollerHandle } from '@slotted/react/message-scroller';
import { Stack } from '@slotted/react/stack';

const TURNS = [
  { id: 'q1', label: 'Pickup' },
  { id: 'q2', label: 'Cold chain' },
  { id: 'q3', label: 'Rebooking' },
  { id: 'q4', label: 'Customer' },
];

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

export default function MessageScrollerNavigatorExample() {
  const scroller = useRef<MessageScrollerHandle>(null);
  const [current, setCurrent] = useState<string | null>(null);

  function handleGo(id: string) {
    scroller.current?.scrollToMessage(id, { highlight: true });
  }

  return (
    <Stack gap={3}>
      <Inline gap={2}>
        {TURNS.map((turn) => (
          <Button
            key={turn.id}
            size="sm"
            variant={turn.id === current ? 'solid' : 'outline'}
            onClick={() => handleGo(turn.id)}
          >
            {turn.label}
          </Button>
        ))}
      </Inline>

      <AspectRatio ratio="square">
        <MessageScroller
          ref={scroller}
          defaultPosition="start"
          onAnchorChange={(id) => setCurrent(id)}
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
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerJump />
        </MessageScroller>
      </AspectRatio>
    </Stack>
  );
}
