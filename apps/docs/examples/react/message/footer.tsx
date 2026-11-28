import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import {
  Bubble,
  BubbleContent,
  Message,
  MessageActions,
  MessageBody,
  MessageFooter,
  MessageVersions,
} from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';
import { useState } from 'react';

const DRAFTS = [
  'The payout failed because the destination account does not exist at the bank.',
  'The bank returned the payout with error R03: no account matches the IBAN on file.',
  'Payout 7731 was returned. The IBAN on file does not match any account at the bank.',
];

export default function MessageFooterExample() {
  const [version, setVersion] = useState(0);

  return (
    <Stack gap={4}>
      <Message
        actionsVisibility="always"
        version={version}
        versionCount={DRAFTS.length}
        onVersionChange={(next) => {
          setVersion(next);
        }}
      >
        <MessageBody>
          <Bubble>
            <BubbleContent>{DRAFTS[version]}</BubbleContent>
          </Bubble>
          <MessageFooter>
            <MessageVersions />
            <MessageActions>
              <IconButton aria-label="Copy reply" variant="ghost" size="sm">
                <Glyph name="copy" />
              </IconButton>
              <IconButton aria-label="Regenerate reply" variant="ghost" size="sm">
                <Glyph name="rotate-cw" />
              </IconButton>
            </MessageActions>
          </MessageFooter>
        </MessageBody>
      </Message>
      <Message actionsVisibility="hover">
        <MessageBody>
          <Bubble>
            <BubbleContent>Hover the message or tab into it to reveal its actions.</BubbleContent>
          </Bubble>
          <MessageFooter>
            <MessageActions>
              <IconButton aria-label="Copy reply" variant="ghost" size="sm">
                <Glyph name="copy" />
              </IconButton>
            </MessageActions>
          </MessageFooter>
        </MessageBody>
      </Message>
    </Stack>
  );
}
