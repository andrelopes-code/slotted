import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

export default function SplitButtonStates() {
  return (
    <Inline gap={3} wrap="wrap">
      <SplitButton disabled>
        <SplitButtonPrimary>Approve payment</SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More approval options" />
          <MenuContent>
            <MenuItem>Approve and notify</MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
      <SplitButton variant="outline">
        <SplitButtonPrimary disabled>Refund order</SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More refund options" />
          <MenuContent>
            <MenuItem>Refund as store credit</MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
      <SplitButton variant="outline">
        <SplitButtonPrimary>Print label</SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More label options" disabled />
          <MenuContent>
            <MenuItem>Print on A6</MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
    </Inline>
  );
}
