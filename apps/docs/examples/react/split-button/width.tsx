import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import { Stack } from '@slotted/react/stack';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

export default function SplitButtonWidth() {
  return (
    <Stack gap={4}>
      <Inline>
        <SplitButton variant="outline">
          <SplitButtonPrimary>Save cart</SplitButtonPrimary>
          <SplitButtonMenu>
            <SplitButtonMenuTrigger aria-label="More cart options" />
            <MenuContent>
              <MenuItem>Save and share</MenuItem>
            </MenuContent>
          </SplitButtonMenu>
        </SplitButton>
      </Inline>
      <SplitButton fullWidth>
        <SplitButtonPrimary>Place order</SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More order options" />
          <MenuContent>
            <MenuItem>Schedule delivery</MenuItem>
            <MenuItem>Pay on invoice</MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
    </Stack>
  );
}
