import { Bubble, BubbleContent } from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';
import { useState } from 'react';

const REPORT =
  'Payout 7731 was returned by the bank with error R03. The IBAN on file does not match any account, ' +
  'so the credit never reached supplier 3310. Finance resubmitted the payout on 29 September after ' +
  'confirming the new IBAN by phone, and the bank accepted the file at 16:20. The credit is expected ' +
  'on the next business day. Invoice 5502 stays open until the credit appears on the statement.';

export default function MessageClampExample() {
  const [open, setOpen] = useState(true);

  return (
    <Stack gap={4}>
      <Bubble maxLines={3}>
        <BubbleContent>{REPORT}</BubbleContent>
      </Bubble>
      <Bubble
        maxLines={3}
        revealed={open}
        onRevealedChange={(next) => {
          setOpen(next);
        }}
      >
        <BubbleContent>{REPORT}</BubbleContent>
      </Bubble>
    </Stack>
  );
}
