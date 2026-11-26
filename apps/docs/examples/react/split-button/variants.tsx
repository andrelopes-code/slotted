import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

const ACTIONS = [
  { variant: 'solid', label: 'Send invoice', alternative: 'Save as draft' },
  { variant: 'outline', label: 'Export', alternative: 'Export as CSV' },
  { variant: 'ghost', label: 'Print', alternative: 'Print packing slip' },
] as const;

export default function SplitButtonVariants() {
  return (
    <Inline gap={3} wrap="wrap">
      {ACTIONS.map((action) => (
        <SplitButton key={action.variant} variant={action.variant}>
          <SplitButtonPrimary>{action.label}</SplitButtonPrimary>
          <SplitButtonMenu>
            <SplitButtonMenuTrigger aria-label={`More options for ${action.label}`} />
            <MenuContent>
              <MenuItem>{action.alternative}</MenuItem>
            </MenuContent>
          </SplitButtonMenu>
        </SplitButton>
      ))}
    </Inline>
  );
}
