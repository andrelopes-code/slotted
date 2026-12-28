import { useState } from 'react';

import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemLabel,
  ListItemSwipe,
  ListItemSwipeAction,
} from '@slotted/react/list-item';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@slotted/react/menu';
import { Stack } from '@slotted/react/stack';

const VISITS = [
  { id: 'v1', customer: 'Contoso Foods', slot: 'Monday, 09:00 to 11:00' },
  { id: 'v2', customer: 'Fabrikam Supply', slot: 'Monday, 13:00 to 15:00' },
  { id: 'v3', customer: 'Tailspin Toys', slot: 'Tuesday, 08:00 to 10:00' },
];

export default function ListItemSwipeOpen() {
  const [open, setOpen] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string[]>([]);

  function handlePin(id: string) {
    setPinned((ids) => (ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id]));
  }

  return (
    <Stack gap={4}>
      <Button variant="outline" onClick={() => setOpen('v1')}>
        Show me the swipe
      </Button>

      <List aria-label="Visits" size="lg" variant="framed">
        {VISITS.map(({ id, customer, slot }) => (
          <ListItem key={id} truncate>
            <ListItemContent>
              <ListItemBody>
                <ListItemLabel>{customer}</ListItemLabel>
                <ListItemDescription>
                  {pinned.includes(id) ? 'Pinned · ' : ''}
                  {slot}
                </ListItemDescription>
              </ListItemBody>
            </ListItemContent>

            <ListItemActions>
              <Menu align="end">
                <MenuTrigger
                  render={(props) => (
                    <IconButton
                      {...props}
                      aria-label={`Actions for ${customer}`}
                      size="sm"
                      variant="ghost"
                    >
                      <Glyph name="ellipsis" />
                    </IconButton>
                  )}
                />
                <MenuContent>
                  <MenuItem onSelect={() => handlePin(id)}>
                    {pinned.includes(id) ? 'Unpin' : 'Pin'}
                  </MenuItem>
                </MenuContent>
              </Menu>
            </ListItemActions>

            <ListItemSwipe
              open={open === id}
              onOpenChange={(next) => setOpen((current) => nextOpen(current, id, next))}
            >
              <ListItemSwipeAction tone="info" onClick={() => handlePin(id)}>
                <Glyph name={pinned.includes(id) ? 'pin-off' : 'pin'} />
                {pinned.includes(id) ? 'Unpin' : 'Pin'}
              </ListItemSwipeAction>
            </ListItemSwipe>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}

/* A row that closes after another has opened leaves the other one open. */
function nextOpen(current: string | null, id: string, open: boolean): string | null {
  if (open) return id;

  return current === id ? null : current;
}
