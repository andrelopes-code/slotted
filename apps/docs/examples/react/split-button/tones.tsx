import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

const ACTIONS = [
  { tone: 'accent', label: 'Send invoice', alternative: 'Save as draft' },
  { tone: 'secondary', label: 'Export', alternative: 'Export as CSV' },
  { tone: 'neutral', label: 'Print', alternative: 'Print packing slip' },
  { tone: 'info', label: 'Share report', alternative: 'Copy link' },
  { tone: 'success', label: 'Approve', alternative: 'Approve and notify' },
  { tone: 'warning', label: 'Hold shipment', alternative: 'Hold until Monday' },
  { tone: 'danger', label: 'Void invoice', alternative: 'Archive instead' },
] as const;

export default function SplitButtonTones() {
  return (
    <Inline gap={3} wrap="wrap">
      {ACTIONS.map((action) => (
        <SplitButton key={action.tone} tone={action.tone}>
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
