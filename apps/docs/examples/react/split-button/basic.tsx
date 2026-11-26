import { useState } from 'react';
import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';
import { Text } from '@slotted/react/typography';

export default function SplitButtonBasic() {
  const [last, setLast] = useState('Invoice 2041 is a draft.');

  return (
    <Inline align="center" gap={3} wrap="wrap">
      <SplitButton>
        <SplitButtonPrimary onClick={() => setLast('Invoice 2041 sent to Harbor Foods.')}>
          Send invoice
        </SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More send options" />
          <MenuContent>
            <MenuItem onSelect={() => setLast('Invoice 2041 sent and queued for printing.')}>
              Send and print
            </MenuItem>
            <MenuItem onSelect={() => setLast('Invoice 2041 scheduled for Monday 08:00.')}>
              Schedule send
            </MenuItem>
            <MenuItem onSelect={() => setLast('Invoice 2041 saved as a draft.')}>
              Save as draft
            </MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
      <Text size="sm" tone="muted">
        {last}
      </Text>
    </Inline>
  );
}
