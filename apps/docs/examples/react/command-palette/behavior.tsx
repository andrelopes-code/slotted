import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { CommandPalette, CommandPaletteTrigger } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const items: CommandPaletteItem[] = [
  { id: 'approve', label: 'Approve order' },
  { id: 'hold', label: 'Hold order' },
  { id: 'cancel', label: 'Cancel order' },
  { id: 'flag', label: 'Flag for review' },
];

export default function CommandPaletteBehaviorExample() {
  const [runs, setRuns] = useState(0);

  return (
    <Stack gap={3}>
      <Inline align="center" gap={3}>
        <CommandPalette
          autoHighlight={false}
          clearOnClose={false}
          closeOnSelect={false}
          highlightMatch={false}
          hotkey="mod+j"
          items={items}
          loop={false}
          onSelect={() => setRuns((count) => count + 1)}
          outsidePress="none"
        >
          <CommandPaletteTrigger
            render={(props) => (
              <Button {...props} tone="secondary" variant="outline">
                Review orders
              </Button>
            )}
          />
        </CommandPalette>

        <CommandPalette disabled hotkey={null} items={items}>
          <CommandPaletteTrigger
            render={(props) => (
              <Button {...props} tone="secondary" variant="outline">
                Archived orders
              </Button>
            )}
          />
        </CommandPalette>
      </Inline>

      <Text size="sm" tone="muted">
        Commands run: {runs}
      </Text>
    </Stack>
  );
}
