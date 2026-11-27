import { Highlight } from '@slotted/react/highlight';
import { List } from '@slotted/react/list';
import { ListItem, ListItemBody, ListItemContent, ListItemLabel } from '@slotted/react/list-item';

export default function HighlightStates() {
  return (
    <List aria-label="Suppliers matching berr" variant="ruled">
      <ListItem>
        <ListItemContent>
          <ListItemBody>
            <ListItemLabel>
              <Highlight query="berr" text="Blueberry Foods" />
            </ListItemLabel>
          </ListItemBody>
        </ListItemContent>
      </ListItem>
      <ListItem>
        <ListItemContent>
          <ListItemBody>
            <ListItemLabel>
              <Highlight disabled query="berr" text="Cloudberry Logistics" />
            </ListItemLabel>
          </ListItemBody>
        </ListItemContent>
      </ListItem>
      <ListItem disabled>
        <ListItemContent>
          <ListItemBody>
            <ListItemLabel>
              <Highlight query="berr" text="Gooseberry Transport" />
            </ListItemLabel>
          </ListItemBody>
        </ListItemContent>
      </ListItem>
    </List>
  );
}
