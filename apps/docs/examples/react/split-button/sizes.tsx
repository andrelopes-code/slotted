import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

const SIZES = ['sm', 'md', 'lg'] as const;

export default function SplitButtonSizes() {
  return (
    <Inline align="center" gap={3} wrap="wrap">
      {SIZES.map((size) => (
        <SplitButton key={size} size={size}>
          <SplitButtonPrimary>Create shipment</SplitButtonPrimary>
          <SplitButtonMenu>
            <SplitButtonMenuTrigger aria-label={`More shipment options, ${size}`} />
            <MenuContent>
              <MenuItem>Create return label</MenuItem>
              <MenuItem>Create pickup request</MenuItem>
            </MenuContent>
          </SplitButtonMenu>
        </SplitButton>
      ))}
    </Inline>
  );
}
