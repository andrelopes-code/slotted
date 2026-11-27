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

const NOTE =
  'Two pallets arrived with crushed corners. The carrier signed the damage report and a claim is open.';

export default function ListItemAlignExample() {
  return (
    <List aria-label="Receiving notes" variant="ruled">
      <ListItem align="center">
        <ListItemContent>
          <ListItemStart>
            <Icon>
              <Glyph name="file-text" />
            </Icon>
          </ListItemStart>
          <ListItemBody>
            <ListItemLabel>Damage report, PO-4471</ListItemLabel>
            <ListItemDescription>{NOTE}</ListItemDescription>
          </ListItemBody>
          <ListItemEnd>14:10</ListItemEnd>
        </ListItemContent>
      </ListItem>
      <ListItem align="start">
        <ListItemContent>
          <ListItemStart>
            <Icon>
              <Glyph name="file-text" />
            </Icon>
          </ListItemStart>
          <ListItemBody>
            <ListItemLabel>Damage report, PO-4475</ListItemLabel>
            <ListItemDescription>{NOTE}</ListItemDescription>
          </ListItemBody>
          <ListItemEnd>15:45</ListItemEnd>
        </ListItemContent>
      </ListItem>
    </List>
  );
}
