import { useState } from 'react';
import type { MouseEvent } from 'react';

import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemLabel,
  ListItemLink,
} from '@slotted/react/list-item';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ListItemElementsExample() {
  const [last, setLast] = useState('None yet');

  function handlePrint() {
    setLast('Pick list sent to the printer');
  }

  function handleOpen(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setLast('Opened the carrier schedule');
  }

  return (
    <Stack gap={3}>
      <List aria-label="Dock office" variant="ruled">
        <ListItem>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>Dock 3 closes at 18:00</ListItemLabel>
              <ListItemDescription>Read only, no interaction</ListItemDescription>
            </ListItemBody>
          </ListItemContent>
        </ListItem>
        <ListItem>
          <ListItemButton onClick={handlePrint}>
            <ListItemBody>
              <ListItemLabel>Print the pick list</ListItemLabel>
              <ListItemDescription>One command</ListItemDescription>
            </ListItemBody>
          </ListItemButton>
        </ListItem>
        <ListItem>
          <ListItemLink href="#schedule" onClick={handleOpen}>
            <ListItemBody>
              <ListItemLabel>Carrier schedule</ListItemLabel>
              <ListItemDescription>One destination</ListItemDescription>
            </ListItemBody>
          </ListItemLink>
        </ListItem>
      </List>
      <Text size="sm" tone="muted">
        Last action: {last}
      </Text>
    </Stack>
  );
}
