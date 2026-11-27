import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDefaultsProvider,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';

const NOTE = 'The carrier signed the damage report and a claim is open for two pallets.';

export default function ListItemDefaultsExample() {
  return (
    <ListItemDefaultsProvider align="start">
      <List aria-label="Receiving notes" variant="ruled">
        <ListItem>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>Damage report, PO-4471</ListItemLabel>
              <ListItemDescription>{NOTE}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>14:10</ListItemEnd>
          </ListItemContent>
        </ListItem>
        <ListItem>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>Damage report, PO-4475</ListItemLabel>
              <ListItemDescription>{NOTE}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>15:45</ListItemEnd>
          </ListItemContent>
        </ListItem>
        <ListItem align="center">
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>Damage report, RT-0932</ListItemLabel>
              <ListItemDescription>{NOTE}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>16:30</ListItemEnd>
          </ListItemContent>
        </ListItem>
      </List>
    </ListItemDefaultsProvider>
  );
}
