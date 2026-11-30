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
  MessageScrollerSeparator,
  MessageScrollerViewport,
} from '@slotted/react/message-scroller';

const ITEMS = [
  { id: 's1', kind: 'day', text: 'Yesterday' },
  {
    id: 'm1',
    kind: 'message',
    author: 'Dana Reyes',
    text: 'Count the returns bay before the shift ends.',
  },
  {
    id: 'm2',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'The count finished at 21:10. Two cartons carry no label.',
  },
  { id: 'm3', kind: 'message', author: 'Dana Reyes', text: 'Hold both cartons for inspection.' },
  {
    id: 'm4',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Both cartons moved to the quarantine rack in aisle 9.',
  },
  { id: 's2', kind: 'note', text: 'Night shift took over at 22:00' },
  {
    id: 'm5',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Night shift confirmed the quarantine rack is sealed.',
  },
  { id: 's3', kind: 'day', text: 'Today' },
  {
    id: 'm6',
    kind: 'message',
    author: 'Dana Reyes',
    text: 'Open the inspection for the two cartons.',
  },
  {
    id: 'm7',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Inspection INS-3302 opened at 07:45.',
  },
  { id: 'm8', kind: 'message', author: 'Dana Reyes', text: 'Assign it to the quality team.' },
  {
    id: 'm9',
    kind: 'message',
    author: 'Dispatch assistant',
    text: 'Assigned to the quality team, due at 12:00.',
  },
];

export default function MessageScrollerSeparatorsExample() {
  return (
    <AspectRatio ratio="square">
      <MessageScroller defaultPosition="start">
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {ITEMS.map((item) => (
              <MessageScrollerItem key={item.id}>
                {item.kind === 'message' ? (
                  <>
                    <Message>
                      <MessageBody>
                        <MessageHeader>
                          <MessageAuthor>{item.author}</MessageAuthor>
                        </MessageHeader>
                        <Bubble>
                          <BubbleContent>{item.text}</BubbleContent>
                        </Bubble>
                      </MessageBody>
                    </Message>
                  </>
                ) : (
                  <MessageScrollerSeparator sticky={item.kind === 'day'}>
                    {item.text}
                  </MessageScrollerSeparator>
                )}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerJump />
      </MessageScroller>
    </AspectRatio>
  );
}
