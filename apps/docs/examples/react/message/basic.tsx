import { Avatar } from '@slotted/react/avatar';
import {
  Bubble,
  BubbleContent,
  Message,
  MessageAuthor,
  MessageAvatar,
  MessageBody,
  MessageHeader,
  MessageTime,
} from '@slotted/react/message';

export default function MessageBasicExample() {
  return (
    <Message>
      <MessageAvatar>
        <Avatar name="Marta Silva" size="sm" />
      </MessageAvatar>
      <MessageBody>
        <MessageHeader>
          <MessageAuthor>Marta Silva</MessageAuthor>
          <MessageTime dateTime="2026-09-30T09:38">09:38</MessageTime>
        </MessageHeader>
        <Bubble>
          <BubbleContent>The payout for order 4821 arrives this afternoon.</BubbleContent>
        </Bubble>
      </MessageBody>
    </Message>
  );
}
