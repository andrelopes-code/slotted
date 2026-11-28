import {
  Bubble,
  BubbleContent,
  BubbleMeta,
  BubbleRetry,
  Message,
  MessageBody,
  MessageFooter,
  MessageReceipt,
  MessageTime,
} from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';
import { useState } from 'react';

export default function MessageDeliveryExample() {
  const [failed, setFailed] = useState(true);

  return (
    <Stack gap={4}>
      <Message align="end" status="sending">
        <MessageBody>
          <Bubble>
            <BubbleContent>
              Sending: the credit note for invoice 5502.
              <BubbleMeta>
                <MessageTime dateTime="2026-09-30T10:02">10:02</MessageTime>
                <MessageReceipt />
              </BubbleMeta>
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Message align="end" status="sent">
        <MessageBody>
          <Bubble>
            <BubbleContent>
              Sent: the refund for order 4821 is approved.
              <BubbleMeta>
                <MessageTime dateTime="2026-09-30T10:03">10:03</MessageTime>
                <MessageReceipt />
              </BubbleMeta>
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Message align="end" status="delivered">
        <MessageBody>
          <Bubble>
            <BubbleContent>
              Delivered: the shipment label is attached.
              <BubbleMeta>
                <MessageTime dateTime="2026-09-30T10:04">10:04</MessageTime>
                <MessageReceipt />
              </BubbleMeta>
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Message align="end" status="read">
        <MessageBody>
          <Bubble>
            <BubbleContent>
              Read: the payout is back on the bank file.
              <BubbleMeta>
                <MessageTime dateTime="2026-09-30T10:05">10:05</MessageTime>
                <MessageReceipt />
              </BubbleMeta>
            </BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
      <Message
        align="end"
        status={failed ? 'failed' : 'sending'}
        onRetry={() => {
          setFailed(false);
        }}
      >
        <MessageBody>
          <Bubble>
            <BubbleContent>The new IBAN for supplier 3310 is ready.</BubbleContent>
            <BubbleRetry />
          </Bubble>
          <MessageFooter>
            <MessageReceipt />
          </MessageFooter>
        </MessageBody>
      </Message>
    </Stack>
  );
}
