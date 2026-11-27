import { useEffect, useState } from 'react';

import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemButton,
  ListItemDescription,
  ListItemLabel,
  ListItemLink,
} from '@slotted/react/list-item';

export default function ListItemBusyExample() {
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    if (!publishing) return;
    const timer = setTimeout(() => setPublishing(false), 2500);
    return () => clearTimeout(timer);
  }, [publishing]);

  function handlePublish() {
    setPublishing(true);
  }

  return (
    <List aria-label="Finance commands" variant="ruled">
      <ListItem loading={publishing}>
        <ListItemButton onClick={handlePublish}>
          <ListItemBody>
            <ListItemLabel>Publish the autumn price list</ListItemLabel>
            <ListItemDescription>Takes 2.5 seconds</ListItemDescription>
          </ListItemBody>
        </ListItemButton>
      </ListItem>
      <ListItem disabled>
        <ListItemLink href="#exports">
          <ListItemBody>
            <ListItemLabel>Exports</ListItemLabel>
            <ListItemDescription>Unavailable while the index rebuilds</ListItemDescription>
          </ListItemBody>
        </ListItemLink>
      </ListItem>
      <ListItem disabled>
        <ListItemButton>
          <ListItemBody>
            <ListItemLabel>Close the fiscal period</ListItemLabel>
            <ListItemDescription>Open invoices remain</ListItemDescription>
          </ListItemBody>
        </ListItemButton>
      </ListItem>
    </List>
  );
}
