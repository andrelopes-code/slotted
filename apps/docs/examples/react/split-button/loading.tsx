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

export default function SplitButtonLoading() {
  const [saving, setSaving] = useState(false);

  function handleSave() {
    setSaving(true);
    setTimeout(() => setSaving(false), 2500);
  }

  return (
    <Inline align="center" gap={3} wrap="wrap">
      <SplitButton loading={saving}>
        <SplitButtonPrimary onClick={handleSave}>Save price list</SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More save options" />
          <MenuContent>
            <MenuItem>Save as draft</MenuItem>
            <MenuItem>Save and publish</MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
      <Text size="sm" tone="muted">
        {saving ? 'Saving 1,240 prices.' : 'Press Save to start a 2.5 second save.'}
      </Text>
    </Inline>
  );
}
