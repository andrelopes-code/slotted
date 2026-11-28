import { AspectRatio } from '@slotted/react/aspect-ratio';
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerJump,
  MessageScrollerUnread,
  MessageScrollerViewport,
} from '@slotted/react/message-scroller';
import { Text } from '@slotted/react/typography';

const READ = [
  { id: 'r1', author: 'Dana Reyes', text: 'Is the Antwerp transfer on track?' },
  { id: 'r2', author: 'Dispatch assistant', text: 'Yes. The truck left at 14:10.' },
  { id: 'r3', author: 'Dana Reyes', text: 'Tell me when it docks.' },
];

const UNREAD = [
  { id: 'u1', author: 'Dispatch assistant', text: 'The truck docked at door 2 at 16:25.' },
  { id: 'u2', author: 'Dispatch assistant', text: 'Receiving counted 18 of 18 pallets.' },
];

export default function MessageScrollerUnreadExample() {
  return (
    <AspectRatio ratio="landscape">
      <MessageScroller defaultPosition="start">
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {READ.map((row) => (
              <MessageScrollerItem key={row.id} messageId={row.id}>
                <Text size="sm" weight="semibold">
                  {row.author}
                </Text>
                <Text size="sm">{row.text}</Text>
              </MessageScrollerItem>
            ))}

            <MessageScrollerItem>
              <MessageScrollerUnread>2 new since 15:00</MessageScrollerUnread>
            </MessageScrollerItem>

            {UNREAD.map((row) => (
              <MessageScrollerItem key={row.id} messageId={row.id}>
                <Text size="sm" weight="semibold">
                  {row.author}
                </Text>
                <Text size="sm">{row.text}</Text>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerJump />
      </MessageScroller>
    </AspectRatio>
  );
}
