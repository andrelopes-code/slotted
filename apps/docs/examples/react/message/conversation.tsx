import { Avatar } from '@slotted/react/avatar';
import {
  Bubble,
  BubbleContent,
  BubbleMeta,
  Message,
  MessageAvatar,
  MessageBody,
  MessageGroup,
  MessageReceipt,
  MessageTime,
} from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';

export default function MessageConversationExample() {
  return (
    <Stack gap={4}>
      <MessageGroup>
        <Message>
          <MessageBody>
            <Bubble>
              <BubbleContent>Tuesday's payout came back with error R03.</BubbleContent>
            </Bubble>
          </MessageBody>
        </Message>
        <Message>
          <MessageBody>
            <Bubble>
              <BubbleContent>The destination account does not exist at the bank.</BubbleContent>
            </Bubble>
          </MessageBody>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar
              name="Marta Silva"
              src="https://api.dicebear.com/11.x/lorelei/svg?seed=Marta%20Silva&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              size="sm"
            />
          </MessageAvatar>
          <MessageBody>
            <Bubble>
              <BubbleContent>Send me the new IBAN and I will resubmit it today.</BubbleContent>
            </Bubble>
          </MessageBody>
        </Message>
      </MessageGroup>
      <Message align="end" status="read">
        <MessageBody>
          <Bubble>
            <BubbleContent>
              Understood. The finance team will send it before noon.
              <BubbleMeta>
                <MessageTime dateTime="2026-09-30T09:41">09:41</MessageTime>
                <MessageReceipt />
              </BubbleMeta>
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
    </Stack>
  );
}
