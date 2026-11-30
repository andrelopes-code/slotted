import { useEffect, useState } from 'react';

import { AspectRatio } from '@slotted/react/aspect-ratio';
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
  MessageScrollerLoader,
  MessageScrollerViewport,
} from '@slotted/react/message-scroller';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const OLDER = [
  [
    {
      id: 'o1',
      own: true,
      author: 'Dana Reyes',
      text: 'Ticket 4821: exports come back empty for one customer.',
    },
    {
      id: 'o2',
      own: false,
      author: 'Dispatch assistant',
      text: 'Each job finished with zero rows. Only workspace ws-3311 shows the pattern.',
    },
  ],
  [
    {
      id: 'p1',
      own: true,
      author: 'Dana Reyes',
      text: 'Did the carrier change its pickup window this month?',
    },
    {
      id: 'p2',
      own: false,
      author: 'Dispatch assistant',
      text: 'Yes. Harbor Freight moved the Rotterdam pickup from 18:00 to 17:30 on the 3rd.',
    },
  ],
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

export default function MessageScrollerHistoryExample() {
  const [loaded, setLoaded] = useState(0);
  const [loading, setLoading] = useState(false);
  const rows = [...OLDER.slice(0, loaded).reverse().flat(), ...ROWS];

  useEffect(() => {
    if (!loading) return undefined;
    const timer = window.setTimeout(() => {
      setLoaded((value) => value + 1);
      setLoading(false);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [loading]);

  function handleReachStart() {
    if (!loading && loaded < OLDER.length) setLoading(true);
  }

  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        Earlier messages loaded: {loaded} of {OLDER.length}
      </Text>

      <AspectRatio ratio="square">
        <MessageScroller defaultPosition="end" onReachStart={handleReachStart}>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {loading ? <MessageScrollerLoader /> : null}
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
