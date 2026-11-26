import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonDefaultsProvider,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

export default function SplitButtonDefaults() {
  return (
    <SplitButtonDefaultsProvider size="sm" variant="outline">
      <Inline gap={3} wrap="wrap">
        <SplitButton>
          <SplitButtonPrimary>Export orders</SplitButtonPrimary>
          <SplitButtonMenu>
            <SplitButtonMenuTrigger aria-label="More export options" />
            <MenuContent>
              <MenuItem>Export as CSV</MenuItem>
            </MenuContent>
          </SplitButtonMenu>
        </SplitButton>
        <SplitButton tone="success" variant="solid">
          <SplitButtonPrimary>Approve order</SplitButtonPrimary>
          <SplitButtonMenu>
            <SplitButtonMenuTrigger aria-label="More approval options" />
            <MenuContent>
              <MenuItem>Approve and notify</MenuItem>
            </MenuContent>
          </SplitButtonMenu>
        </SplitButton>
      </Inline>
    </SplitButtonDefaultsProvider>
  );
}
