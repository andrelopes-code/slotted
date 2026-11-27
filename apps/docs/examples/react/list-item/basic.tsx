import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
  ListItemStart,
} from '@slotted/react/list-item';

const SHIPMENTS = [
  {
    id: 'PO-4471',
    name: 'PO-4471 from Atlas Freight',
    detail: '12 pallets, dock 3',
    eta: '14:10',
    glyph: 'inbox',
  },
  {
    id: 'PO-4475',
    name: 'PO-4475 from Contoso Foods',
    detail: '8 pallets, dock 1',
    eta: '15:45',
    glyph: 'file-text',
  },
  {
    id: 'RT-0932',
    name: 'RT-0932 from Ember Goods',
    detail: '3 cartons, returns bay',
    eta: '16:30',
    glyph: 'rotate-ccw',
  },
] as const;

export default function ListItemBasicExample() {
  return (
    <List aria-label="Inbound shipments" variant="ruled">
      {SHIPMENTS.map((shipment) => (
        <ListItem key={shipment.id}>
          <ListItemContent>
            <ListItemStart>
              <Icon>
                <Glyph name={shipment.glyph} />
              </Icon>
            </ListItemStart>
            <ListItemBody>
              <ListItemLabel>{shipment.name}</ListItemLabel>
              <ListItemDescription>{shipment.detail}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>{shipment.eta}</ListItemEnd>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
  );
}
