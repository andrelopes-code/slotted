import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemDescription,
  ListItemLabel,
  ListItemLink,
} from '@slotted/react/list-item';

const CARRIERS = [
  { id: 'ups', name: 'UPS Ground', pickup: 'Pickup at 16:30' },
  { id: 'fedex', name: 'FedEx Express', pickup: 'Pickup at 17:00' },
  { id: 'usps', name: 'USPS Priority', pickup: 'Drop-off by 18:00' },
];

export default function ListItemActionsExample() {
  const [paused, setPaused] = useState<string[]>(['fedex']);

  function handleToggle(id: string) {
    setPaused((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  }

  return (
    <List aria-label="Carriers" variant="ruled">
      {CARRIERS.map((carrier) => (
        <ListItem key={carrier.id} disabled={paused.includes(carrier.id)}>
          <ListItemLink href={`#${carrier.id}`}>
            <ListItemBody>
              <ListItemLabel>{carrier.name}</ListItemLabel>
              <ListItemDescription>{carrier.pickup}</ListItemDescription>
            </ListItemBody>
          </ListItemLink>
          <ListItemActions>
            <Button
              aria-label={`${paused.includes(carrier.id) ? 'Resume' : 'Pause'} ${carrier.name}`}
              size="sm"
              variant="ghost"
              onClick={() => handleToggle(carrier.id)}
            >
              {paused.includes(carrier.id) ? 'Resume' : 'Pause'}
            </Button>
          </ListItemActions>
        </ListItem>
      ))}
    </List>
  );
}
