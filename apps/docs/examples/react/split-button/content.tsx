import { Glyph } from '@slotted/react/icon';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

export default function SplitButtonContent() {
  return (
    <SplitButton tone="secondary">
      <SplitButtonPrimary start={<Glyph name="download" />}>Export report</SplitButtonPrimary>
      <SplitButtonMenu>
        <SplitButtonMenuTrigger aria-label="More export formats" />
        <MenuContent>
          <MenuItem>Export as CSV</MenuItem>
          <MenuItem>Export as PDF</MenuItem>
        </MenuContent>
      </SplitButtonMenu>
    </SplitButton>
  );
}
