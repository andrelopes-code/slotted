import { useState } from 'react';

import { Button } from '@slotted/react/button';
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelHandle,
  FloatingPanelTitle,
} from '@slotted/react/floating-panel';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function FloatingPanelBasic() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open shipping estimate</Button>

      <FloatingPanel onOpenChange={setOpen} open={open}>
        <FloatingPanelHandle>
          <FloatingPanelTitle>Shipping estimate</FloatingPanelTitle>
          <FloatingPanelClose />
        </FloatingPanelHandle>
        <FloatingPanelBody>
          <Stack gap={3}>
            <Inline justify="between">
              <Text size="sm" tone="muted">
                Order 48213
              </Text>
              <Text size="sm">14 cases</Text>
            </Inline>
            <Inline justify="between">
              <Text size="sm" tone="muted">
                Freight
              </Text>
              <Text size="sm">$86.40</Text>
            </Inline>
            <Inline justify="between">
              <Text size="sm" weight="semibold">
                Total
              </Text>
              <Text size="sm" weight="semibold">
                $1,326.40
              </Text>
            </Inline>
          </Stack>
        </FloatingPanelBody>
      </FloatingPanel>
    </>
  );
}
