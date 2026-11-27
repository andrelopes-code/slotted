import { useState } from 'react';
import type { MouseEvent } from 'react';

import { Checkbox } from '@slotted/react/checkbox';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemDescription,
  ListItemLabel,
  ListItemLink,
  ListItemSelect,
} from '@slotted/react/list-item';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const STAGES = [
  { id: 'receiving', name: 'Receiving', detail: '14 inbound pallets' },
  { id: 'putaway', name: 'Putaway', detail: '9 pallets to shelve' },
  { id: 'picking', name: 'Picking', detail: '312 orders to ship today' },
  { id: 'packing', name: 'Packing', detail: '74 parcels waiting' },
];

export default function ListItemStatesExample() {
  const [here, setHere] = useState('picking');
  const [picked, setPicked] = useState<string[]>(['putaway', 'picking']);

  function handleVisit(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setHere(id);
  }

  function handlePick(id: string, checked: boolean) {
    setPicked((current) => (checked ? [...current, id] : current.filter((entry) => entry !== id)));
  }

  return (
    <List aria-label="Warehouse stages" variant="ruled">
      {STAGES.map((stage) => (
        <ListItem
          key={stage.id}
          current={stage.id === here ? 'page' : false}
          selected={picked.includes(stage.id)}
        >
          <ListItemSelect>
            <Checkbox
              checked={picked.includes(stage.id)}
              onCheckedChange={(checked) => handlePick(stage.id, checked)}
            >
              <VisuallyHidden>Select {stage.name}</VisuallyHidden>
            </Checkbox>
          </ListItemSelect>
          <ListItemLink href={`#${stage.id}`} onClick={(event) => handleVisit(event, stage.id)}>
            <ListItemBody>
              <ListItemLabel>{stage.name}</ListItemLabel>
              <ListItemDescription>{stage.detail}</ListItemDescription>
            </ListItemBody>
          </ListItemLink>
        </ListItem>
      ))}
    </List>
  );
}
