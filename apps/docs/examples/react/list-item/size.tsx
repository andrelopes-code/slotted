import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';

const DOCKS = [
  { size: 'sm', name: 'Dock 1', detail: 'Refrigerated', load: '6 of 8 bays' },
  { size: 'md', name: 'Dock 2', detail: 'Ambient', load: '3 of 12 bays' },
  { size: 'lg', name: 'Dock 3', detail: 'Oversize freight', load: '2 of 4 bays' },
] as const;

export default function ListItemSizeExample() {
  return (
    <List aria-label="Docks" variant="ruled">
      {DOCKS.map((dock) => (
        <ListItem key={dock.size} size={dock.size}>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{dock.name}</ListItemLabel>
              <ListItemDescription>{dock.detail}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>{dock.load}</ListItemEnd>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
  );
}
