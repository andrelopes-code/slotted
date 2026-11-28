import {
  Bubble,
  BubbleContent,
  BubbleReaction,
  BubbleReactions,
  Message,
  MessageBody,
} from '@slotted/react/message';
import { useState } from 'react';

export default function MessageReactionsExample() {
  const [confirmed, setConfirmed] = useState(true);

  return (
    <Message>
      <MessageBody>
        <Bubble>
          <BubbleContent>The warehouse confirmed the new pickup window for Friday.</BubbleContent>
          <BubbleReactions>
            <BubbleReaction
              count={confirmed ? 4 : 3}
              pressed={confirmed}
              onPressedChange={(next) => {
                setConfirmed(next);
              }}
            >
              Confirmed
            </BubbleReaction>
            <BubbleReaction count={1}>Needs review</BubbleReaction>
            <BubbleReaction count={2} disabled>
              Duplicate
            </BubbleReaction>
          </BubbleReactions>
        </Bubble>
      </MessageBody>
    </Message>
  );
}
