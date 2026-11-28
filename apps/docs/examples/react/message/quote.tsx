import { Bubble, BubbleContent, BubbleQuote, Message, MessageBody } from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

export default function MessageQuoteExample() {
  const [jumped, setJumped] = useState(false);

  return (
    <Stack gap={4}>
      <Message align="end">
        <MessageBody>
          <Bubble>
            <BubbleContent>
              <BubbleQuote
                author="Marta Silva"
                onJump={() => {
                  setJumped(true);
                }}
              >
                The destination account does not exist at the bank.
              </BubbleQuote>
              Send me the IBAN when it arrives.
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Text size="sm" tone="muted">
        {jumped ? 'The scroller would now show the quoted message.' : 'Press the quote to jump.'}
      </Text>
      <Message>
        <MessageBody>
          <Bubble>
            <BubbleContent>
              <BubbleQuote author="You">Send me the IBAN when it arrives.</BubbleQuote>
              It arrives this afternoon.
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
    </Stack>
  );
}
