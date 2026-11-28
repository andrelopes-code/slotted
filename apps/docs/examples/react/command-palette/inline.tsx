import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { CommandPalette } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Inline } from '@slotted/react/inline';
import { Popover, PopoverContent, PopoverLayer, PopoverTrigger } from '@slotted/react/popover';
import { Text } from '@slotted/react/typography';

const people: CommandPaletteItem[] = [
  { id: 'nancy', label: 'Nancy Davolio', description: 'Sales Representative' },
  { id: 'andrew', label: 'Andrew Fuller', description: 'Vice President, Sales' },
  { id: 'janet', label: 'Janet Leverling', description: 'Sales Representative' },
  { id: 'margaret', label: 'Margaret Peacock', description: 'Sales Representative' },
];

export default function CommandPaletteInlineExample() {
  const [assignee, setAssignee] = useState('Nobody');

  return (
    <Inline align="center" gap={3}>
      <Popover>
        <PopoverTrigger
          render={(props) => (
            <Button {...props} tone="secondary" variant="outline">
              Assign to…
            </Button>
          )}
        />
        <PopoverLayer>
          <PopoverContent>
            <CommandPalette
              footer={null}
              items={people}
              messages={{ placeholder: 'Search people…' }}
              onSelect={(item) => setAssignee(item.label)}
              presentation="inline"
            />
          </PopoverContent>
        </PopoverLayer>
      </Popover>

      <Text size="sm" tone="muted">
        Assigned to: {assignee}
      </Text>
    </Inline>
  );
}
