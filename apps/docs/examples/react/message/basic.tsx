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
        <Avatar
          name="Marta Silva"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Marta%20Silva&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          size="sm"
        />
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
