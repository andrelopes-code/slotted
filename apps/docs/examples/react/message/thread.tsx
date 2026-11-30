import { Avatar } from '@slotted/react/avatar';
import {
  Bubble,
  BubbleContent,
  BubbleReaction,
  BubbleReactions,
  Message,
  MessageAuthor,
  MessageAvatar,
  MessageBody,
  MessageDefaultsProvider,
  MessageHeader,
  MessageTime,
} from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';

export default function MessageThreadExample() {
  return (
    <MessageDefaultsProvider layout="thread">
      <Stack gap={4}>
        <Message>
          <MessageAvatar>
            <Avatar
              name="Emily Parker"
              src="https://api.dicebear.com/11.x/lorelei/svg?seed=Emily%20Parker&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
            />
          </MessageAvatar>
          <MessageBody>
            <MessageHeader>
              <MessageAuthor>Emily Parker</MessageAuthor>
              <MessageTime dateTime="2026-09-30T09:12">4 minutes ago</MessageTime>
            </MessageHeader>
            <Bubble>
              <BubbleContent>Can we name the SSO owner before the vendor review?</BubbleContent>
              <BubbleReactions>
                <BubbleReaction count={3}>Agree</BubbleReaction>
              </BubbleReactions>
            </Bubble>
          </MessageBody>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar
              name="Tomas Berg"
              src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Berg&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
            />
          </MessageAvatar>
          <MessageBody>
            <MessageHeader>
              <MessageAuthor>Tomas Berg</MessageAuthor>
              <MessageTime dateTime="2026-09-30T09:15">1 minute ago</MessageTime>
            </MessageHeader>
            <Bubble>
              <BubbleContent>Marta Silva owns it. I will add her to the review.</BubbleContent>
            </Bubble>
          </MessageBody>
        </Message>
      </Stack>
    </MessageDefaultsProvider>
  );
}
