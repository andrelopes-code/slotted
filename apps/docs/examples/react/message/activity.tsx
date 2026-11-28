import { Glyph, Icon } from '@slotted/react/icon';
import { Message, MessageActivity, MessageActivityStep, MessageBody } from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';

export default function MessageActivityExample() {
  return (
    <Stack gap={4}>
      <Message status="streaming">
        <MessageBody>
          <MessageActivity>
            <MessageActivityStep
              status="complete"
              icon={
                <Icon>
                  <Glyph name="file-text" />
                </Icon>
              }
            >
              Read the payout log for 28 September
            </MessageActivityStep>
            <MessageActivityStep
              status="complete"
              icon={
                <Icon>
                  <Glyph name="file-spreadsheet" />
                </Icon>
              }
            >
              Matched 126 payouts to the bank file
            </MessageActivityStep>
            <MessageActivityStep
              status="current"
              icon={
                <Icon>
                  <Glyph name="search" />
                </Icon>
              }
            >
              Looking for the cause of error R03
            </MessageActivityStep>
            <MessageActivityStep
              status="pending"
              icon={
                <Icon>
                  <Glyph name="pencil" />
                </Icon>
              }
            >
              Drafting the reply
            </MessageActivityStep>
          </MessageActivity>
        </MessageBody>
      </Message>
      <Message>
        <MessageBody>
          <MessageActivity variant="plain">
            <MessageActivityStep status="complete">
              Checked the carrier calendar
            </MessageActivityStep>
            <MessageActivityStep>Comparing the three pickup windows</MessageActivityStep>
          </MessageActivity>
        </MessageBody>
      </Message>
      <Message>
        <MessageBody>
          <MessageActivity shimmer={false}>
            <MessageActivityStep>Waiting for the bank to confirm the credit</MessageActivityStep>
          </MessageActivity>
        </MessageBody>
      </Message>
    </Stack>
  );
}
