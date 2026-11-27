import { useState } from 'react';

import { List } from '@slotted/react/list';
import { ListItem, ListItemBody, ListItemButton, ListItemLabel } from '@slotted/react/list-item';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const COMMANDS = [
  { tone: 'secondary', label: 'Archive the 2023 price list' },
  { tone: 'accent', label: 'Publish the autumn price list' },
  { tone: 'info', label: 'Share the carrier scorecard' },
  { tone: 'success', label: 'Approve invoice INV-3081' },
  { tone: 'warning', label: 'Release the held order SO-1190' },
  { tone: 'danger', label: 'Cancel shipment SH-7712' },
] as const;

export default function ListItemToneExample() {
  const [last, setLast] = useState('None yet');

  return (
    <Stack gap={3}>
      <List aria-label="Commands" variant="ruled">
        {COMMANDS.map((command) => (
          <ListItem key={command.tone} tone={command.tone}>
            <ListItemButton onClick={() => setLast(command.label)}>
              <ListItemBody>
                <ListItemLabel>{command.label}</ListItemLabel>
              </ListItemBody>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Text size="sm" tone="muted">
        Last command: {last}
      </Text>
    </Stack>
  );
}
