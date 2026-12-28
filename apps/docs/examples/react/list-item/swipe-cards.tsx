import { useState } from 'react';

import { Badge } from '@slotted/react/badge';
import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
  ListItemSwipe,
  ListItemSwipeAction,
} from '@slotted/react/list-item';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@slotted/react/menu';

const STOPS = [
  { id: 's1', customer: 'Adventure Works', address: '18 Harbor Street' },
  { id: 's2', customer: 'Litware', address: '240 Canal Road' },
  { id: 's3', customer: 'Wide World', address: '7 Mill Lane' },
  { id: 's4', customer: 'Coho Winery', address: '91 Vine Avenue' },
];

export default function ListItemSwipeCards() {
  const [done, setDone] = useState<string[]>(['s1']);
  const [late, setLate] = useState<string[]>([]);

  function handleDone(id: string) {
    setDone((ids) => (ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id]));
  }

  function handleLate(id: string) {
    setLate((ids) => (ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id]));
  }

  return (
    <List aria-label="Stops" size="lg" variant="separated">
      {STOPS.map(({ id, customer, address }) => (
        <ListItem key={id} endPlacement="beside" truncate>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{customer}</ListItemLabel>
              <ListItemDescription>{address}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>
              {late.includes(id) && !done.includes(id) && <Badge tone="warning">Late</Badge>}
              {done.includes(id) && <Badge tone="success">Delivered</Badge>}
            </ListItemEnd>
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
                <MenuItem onSelect={() => handleDone(id)}>
                  {done.includes(id) ? 'Reopen the stop' : 'Mark as delivered'}
                </MenuItem>
                <MenuItem disabled={done.includes(id)} onSelect={() => handleLate(id)}>
                  {late.includes(id) ? 'Back on time' : 'Report a delay'}
                </MenuItem>
              </MenuContent>
            </Menu>
          </ListItemActions>

          <ListItemSwipe fullSwipe>
            <ListItemSwipeAction
              disabled={done.includes(id)}
              tone="warning"
              onClick={() => handleLate(id)}
            >
              <Glyph name="clock" />
              {late.includes(id) ? 'On time' : 'Late'}
            </ListItemSwipeAction>
            <ListItemSwipeAction tone="success" onClick={() => handleDone(id)}>
              <Glyph name={done.includes(id) ? 'rotate-ccw' : 'check'} />
              {done.includes(id) ? 'Reopen' : 'Delivered'}
            </ListItemSwipeAction>
          </ListItemSwipe>
        </ListItem>
      ))}
    </List>
  );
}
