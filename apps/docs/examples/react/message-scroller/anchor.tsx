import { useState } from 'react';

import { AspectRatio } from '@slotted/react/aspect-ratio';
import { Button } from '@slotted/react/button';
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
import { Stack } from '@slotted/react/stack';

const FOLLOW_UPS = [
  {
    id: 'q5',
    own: true,
    author: 'Dana Reyes',
    text: 'Which warehouse holds the replacement stock?',
  },
  {
    id: 'a5',
    own: false,
    author: 'Dispatch assistant',
    text: 'Rotterdam holds 40 units. Antwerp holds 12 and can ship by 06:00.',
  },
  {
    id: 'q6',
    own: true,
    author: 'Dana Reyes',
    text: 'Reserve the 40 units for order NW-20418.',
  },
  {
    id: 'a6',
    own: false,
    author: 'Dispatch assistant',
    text: 'Reserved. The pick list prints at 05:30.',
  },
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

export default function MessageScrollerAnchorExample() {
  const [sent, setSent] = useState(0);
  const rows = [...ROWS, ...FOLLOW_UPS.slice(0, sent * 2)];

  function handleSend() {
    setSent((value) => value + 1);
  }

  return (
    <Stack gap={3}>
      <Button size="sm" disabled={sent === 2} onClick={handleSend}>
        Send the next question
      </Button>

      <AspectRatio ratio="square">
        <MessageScroller peek={48} scrollMargin={8}>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {rows.map((row) => (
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
